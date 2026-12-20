# CODEMAP — карта коду

> **Цей файл створює скрипт. Руками не правити** — зміни зітруться.
> Перебудувати: `npm run map`. Чи не відстала карта — скаже `./tools/check.sh`.
>
> Карта веде в `src/`, а не в `dist/index.html`: `dist` перезбирається
> щоразу, тому номери рядків у ньому старіють одразу.
>
> **Навіщо:** щоб не тягнути в контекст AI-сесії весь код. Спершу карта —
> потім читати лише потрібний файл.

## Огляд

| Метрика | Значення |
|---|---|
| Файлів JS | 136 |
| Рядків JS | 62885 |
| Файлів CSS | 65 |
| Рядків CSS | 13251 |
| Сутностей верхнього рівня | 4628 |
| Ключів сховища (FLOW_KEYS) | 95 |

## Файли JS

| Файл | Рядків | Сутностей |
|---|---|---|
| `desktop/main.js` | 258 | 14 |
| `desktop/preload.js` | 24 | 0 |
| `src/scripts/01-crash-screen.js` | 111 | 14 |
| `src/scripts/03-quota-banner.js` | 14 | 2 |
| `src/scripts/04-boot-skeleton.js` | 25 | 4 |
| `src/scripts/21-newyear-countdown.js` | 167 | 15 |
| `src/scripts/40-pets-3d.js` | 318 | 0 |
| `src/scripts/41-theme-layer.js` | 153 | 0 |
| `src/scripts/42-voice-island.js` | 891 | 0 |
| `src/scripts/core/00-i18n.js` | 184 | 1 |
| `src/scripts/core/00a-i18n-uk.js` | 1965 | 0 |
| `src/scripts/core/00b-i18n-en.js` | 1963 | 0 |
| `src/scripts/core/01-base.js` | 516 | 44 |
| `src/scripts/core/02-storage.js` | 2930 | 228 |
| `src/scripts/core/03-platform.js` | 78 | 18 |
| `src/scripts/core/04-folders-nav.js` | 455 | 63 |
| `src/scripts/core/05-spaces.js` | 761 | 64 |
| `src/scripts/core/06-wishes.js` | 1718 | 125 |
| `src/scripts/core/07-values.js` | 21 | 4 |
| `src/scripts/core/08-finance.js` | 1054 | 149 |
| `src/scripts/core/09-goals.js` | 809 | 34 |
| `src/scripts/core/10-planner.js` | 353 | 35 |
| `src/scripts/core/11-ai-flow.js` | 900 | 114 |
| `src/scripts/core/12-ai-agent.js` | 2993 | 140 |
| `src/scripts/core/13-pets.js` | 271 | 28 |
| `src/scripts/core/14-react.js` | 326 | 42 |
| `src/scripts/core/14a-voice.js` | 232 | 11 |
| `src/scripts/core/15-flow-spot.js` | 2953 | 188 |
| `src/scripts/core/16-dashboard.js` | 1611 | 90 |
| `src/scripts/core/17-folder-render.js` | 16 | 2 |
| `src/scripts/core/18-debts.js` | 271 | 24 |
| `src/scripts/core/19-spending.js` | 136 | 14 |
| `src/scripts/core/20-work.js` | 644 | 63 |
| `src/scripts/core/21-patterns.js` | 34 | 6 |
| `src/scripts/core/22-diary.js` | 1074 | 115 |
| `src/scripts/core/22a-blocks.js` | 190 | 8 |
| `src/scripts/core/23-board.js` | 323 | 30 |
| `src/scripts/core/24-reminders.js` | 195 | 17 |
| `src/scripts/core/25-reader.js` | 566 | 40 |
| `src/scripts/core/26-blocks-render.js` | 1207 | 16 |
| `src/scripts/core/27-canvas.js` | 809 | 46 |
| `src/scripts/core/28-vision.js` | 36 | 3 |
| `src/scripts/core/29-more-screen.js` | 732 | 36 |
| `src/scripts/core/30-dev-gate.js` | 40 | 5 |
| `src/scripts/core/32-global-search.js` | 152 | 13 |
| `src/scripts/core/34-shortcuts.js` | 54 | 5 |
| `src/scripts/core/35-channel.js` | 700 | 65 |
| `src/scripts/core/36-chats.js` | 1804 | 198 |
| `src/scripts/core/37-ai-privacy.js` | 254 | 21 |
| `src/scripts/core/39-spheres.js` | 231 | 20 |
| `src/scripts/core/40-year-letter.js` | 283 | 29 |
| `src/scripts/core/41-journal.js` | 534 | 50 |
| `src/scripts/core/42-day.js` | 204 | 25 |
| `src/scripts/core/43-month.js` | 277 | 32 |
| `src/scripts/core/44-prizes.js` | 155 | 21 |
| `src/scripts/core/45-year.js` | 27 | 4 |
| `src/scripts/core/46-wallet.js` | 1295 | 114 |
| `src/scripts/core/47-rules.js` | 319 | 29 |
| `src/scripts/core/48-hero.js` | 342 | 41 |
| `src/scripts/core/48-widgets.js` | 1029 | 114 |
| `src/scripts/core/49-calendar.js` | 258 | 27 |
| `src/scripts/core/49-finlit.js` | 131 | 15 |
| `src/scripts/core/50-quickadd.js` | 66 | 5 |
| `src/scripts/core/51-money-reset.js` | 149 | 16 |
| `src/scripts/core/52-fresh-start.js` | 235 | 32 |
| `src/scripts/core/53-starter.js` | 178 | 22 |
| `src/scripts/core/54-intro.js` | 132 | 13 |
| `src/scripts/core/54-links.js` | 458 | 61 |
| `src/scripts/core/55-focus.js` | 409 | 45 |
| `src/scripts/core/57-core.js` | 190 | 17 |
| `src/scripts/core/57-my-plan.js` | 369 | 34 |
| `src/scripts/core/58-moods.js` | 364 | 41 |
| `src/scripts/core/60-core-actions.js` | 2449 | 88 |
| `src/scripts/core/61-folder-canvas.js` | 153 | 15 |
| `src/scripts/core/62-block-store.js` | 249 | 31 |
| `src/scripts/core/63-widget-sheet.js` | 386 | 22 |
| `src/scripts/core/64-rich-text.js` | 195 | 22 |
| `src/scripts/core/65-plan.js` | 685 | 88 |
| `src/scripts/core/66-year-planner.js` | 1366 | 148 |
| `src/scripts/core/67-work-panel.js` | 89 | 9 |
| `src/scripts/core/68-ready-folders.js` | 46 | 6 |
| `src/scripts/core/69-vis-session.js` | 117 | 6 |
| `src/scripts/core/70-wish-path.js` | 199 | 14 |
| `src/scripts/core/71-lenses.js` | 445 | 41 |
| `src/scripts/core/72-rit-finish.js` | 106 | 9 |
| `src/scripts/core/73-rit-media.js` | 103 | 4 |
| `src/scripts/core/74-wish-map2.js` | 93 | 10 |
| `src/scripts/core/75-rit-history.js` | 115 | 7 |
| `src/scripts/core/76-capsule.js` | 163 | 16 |
| `src/scripts/core/77-mcp-inbox.js` | 394 | 34 |
| `src/scripts/core/78-now.js` | 200 | 20 |
| `src/scripts/core/79-capacity.js` | 132 | 18 |
| `src/scripts/core/80-wallet-insights.js` | 233 | 33 |
| `src/scripts/core/81-timeline.js` | 88 | 10 |
| `src/scripts/core/82-start-core.js` | 269 | 38 |
| `src/scripts/core/83-ai-chat-ux.js` | 152 | 16 |
| `src/scripts/core/84-office-chat.js` | 527 | 75 |
| `src/scripts/page-editor/01-palette.js` | 180 | 18 |
| `src/scripts/page-editor/02-block-styles.js` | 1045 | 75 |
| `src/scripts/page-editor/03-premium-pack.js` | 1258 | 65 |
| `src/scripts/page-editor/04-table.js` | 429 | 44 |
| `src/scripts/page-editor/05-fold.js` | 66 | 8 |
| `src/scripts/page-editor/08-w-projects-hub.js` | 867 | 48 |
| `src/scripts/page-editor/08b-rich-text.js` | 618 | 102 |
| `src/scripts/page-editor/09-open-page.js` | 33 | 1 |
| `src/scripts/page-editor/10-mic.js` | 201 | 13 |
| `src/vendor/jszip.min.js` _(мініфікований вендор)_ | 13 | — |
| `src/vendor/pdf.min.js` _(мініфікований вендор)_ | 22 | — |
| `src/vendor/supabase.min.js` _(мініфікований вендор)_ | 11 | — |
| `src/web/consent.js` | 368 | 41 |
| `src/web/hero-assets.js` _(мініфікований вендор)_ | 51 | — |
| `src/web/hero-outfits.js` _(мініфікований вендор)_ | 34 | — |
| `src/web/starter-assets.js` _(мініфікований вендор)_ | 15 | — |
| `src/web/sw.js` | 114 | 9 |
| `tools/blockcheck.mjs` | 117 | 6 |
| `tools/i18n-check.js` | 63 | 12 |
| `tools/make-icon.js` | 40 | 5 |
| `tools/mcp-blocks.mjs` | 143 | 16 |
| `tools/scriptcheck.js` | 98 | 12 |
| `tools/shots.js` | 100 | 18 |
| `tools/smoke.js` | 125 | 5 |
| `tools/sync-fake-cloud.js` | 301 | 36 |
| `tools/test-ai-usage.mjs` | 484 | 18 |
| `tools/test-capacity.mjs` | 62 | 16 |
| `tools/test-migrations.js` | 773 | 58 |
| `tools/test-month.js` | 200 | 7 |
| `tools/test-oauth-lock.mjs` | 345 | 26 |
| `tools/test-rls.mjs` | 150 | 16 |
| `tools/test-start-core.js` | 35 | 8 |
| `tools/test-sync.js` | 851 | 56 |
| `worker/flow-ai-worker.js` | 995 | 58 |
| `worker/frequency-mcp-worker.js` _(мініфікований вендор)_ | 1120 | — |
| `worker/preview-worker.js` | 269 | 24 |
| `worker/test-mcp-worker.mjs` | 663 | 42 |
| `worker/test-preview-worker.mjs` | 103 | 11 |
| `worker/test-worker.mjs` | 643 | 13 |

## Файли CSS

| Файл | Рядків | Селекторів |
|---|---|---|
| `src/styles/00-fonts.css` | 68 | 0 |
| `src/styles/04-diary.css` | 289 | 0 |
| `src/styles/10-fd26.css` | 33 | 0 |
| `src/styles/12-theme-nightfire.css` | 356 | 2 |
| `src/styles/16-mx.css` | 176 | 2 |
| `src/styles/17-horizon.css` | 212 | 1 |
| `src/styles/18-standalone.css` | 43 | 1 |
| `src/styles/19-themes-flat.css` | 348 | 3 |
| `src/styles/20-depth.css` | 118 | 7 |
| `src/styles/21-hero-week.css` | 133 | 2 |
| `src/styles/22-more-screen.css` | 222 | 0 |
| `src/styles/23-doc-readable.css` | 100 | 4 |
| `src/styles/24-glass.css` | 367 | 3 |
| `src/styles/core/01-tokens-base.css` | 367 | 7 |
| `src/styles/core/02-page-editor.css` | 1376 | 8 |
| `src/styles/core/03-folders-projects.css` | 545 | 0 |
| `src/styles/core/04-menus.css` | 105 | 0 |
| `src/styles/core/05-values-wishes.css` | 189 | 0 |
| `src/styles/core/06-goals.css` | 110 | 0 |
| `src/styles/core/07-finance.css` | 516 | 0 |
| `src/styles/core/08-work.css` | 255 | 0 |
| `src/styles/core/09-board-canvas.css` | 178 | 3 |
| `src/styles/core/10-reader-blocks.css` | 425 | 4 |
| `src/styles/core/11-spaces-desktop.css` | 226 | 0 |
| `src/styles/core/12-pets-more-planner.css` | 779 | 0 |
| `src/styles/core/13-search-capture.css` | 83 | 0 |
| `src/styles/core/18-channel.css` | 205 | 0 |
| `src/styles/core/19-chats.css` | 510 | 0 |
| `src/styles/core/21-spheres.css` | 64 | 0 |
| `src/styles/core/22-year-letter.css` | 70 | 0 |
| `src/styles/core/23-ritual-steps.css` | 77 | 0 |
| `src/styles/core/24-home-gallery.css` | 409 | 0 |
| `src/styles/core/25-journal.css` | 135 | 0 |
| `src/styles/core/26-day.css` | 36 | 0 |
| `src/styles/core/27-month.css` | 118 | 0 |
| `src/styles/core/28-prizes.css` | 41 | 0 |
| `src/styles/core/30-wallet.css` | 362 | 0 |
| `src/styles/core/31-rules.css` | 67 | 0 |
| `src/styles/core/32-widgets.css` | 441 | 0 |
| `src/styles/core/33-starter.css` | 63 | 0 |
| `src/styles/core/34-intro.css` | 106 | 0 |
| `src/styles/core/35-focus.css` | 117 | 0 |
| `src/styles/core/37-moods.css` | 86 | 0 |
| `src/styles/core/37-my-plan.css` | 99 | 0 |
| `src/styles/core/39-folder-canvas.css` | 42 | 0 |
| `src/styles/core/40-block-store.css` | 154 | 0 |
| `src/styles/core/41-widget-sheet.css` | 199 | 0 |
| `src/styles/core/42-plan.css` | 336 | 2 |
| `src/styles/core/43-year-planner.css` | 581 | 0 |
| `src/styles/core/44-vis-session.css` | 48 | 0 |
| `src/styles/core/45-lenses.css` | 404 | 0 |
| `src/styles/core/46-rit-finish.css` | 29 | 0 |
| `src/styles/core/47-rit-media.css` | 40 | 0 |
| `src/styles/core/48-wish-map2.css` | 35 | 0 |
| `src/styles/core/49-rit-history.css` | 44 | 0 |
| `src/styles/core/50-capsule.css` | 30 | 0 |
| `src/styles/core/51-now.css` | 37 | 0 |
| `src/styles/core/52-ai-talk.css` | 46 | 0 |
| `src/styles/core/53-voice-capsule.css` | 42 | 0 |
| `src/styles/core/54-ds-block.css` | 124 | 1 |
| `src/styles/core/54-timeline.css` | 117 | 0 |
| `src/styles/core/55-start-core.css` | 57 | 0 |
| `src/styles/core/56-ai-chat-ux.css` | 19 | 0 |
| `src/styles/core/56-ai-dense.css` | 79 | 0 |
| `src/styles/core/57-office-chat.css` | 163 | 0 |

## Ключі сховища — FLOW_KEYS (95)

`src/scripts/core/01-base.js`

`0` · `active_space_map_v2` · `ai_chat` · `ai_chats_col` · `ai_endpoint` · `ai_memory`

`ai_mentor_v1` · `ai_name` · `ai_pet` · `ai_privacy_v1` · `ai_prompts` · `ai_threads_v1`

`ai_voice` · `ai_win_mode` · `ai_win_w` · `blocks_got` · `blockusage` · `board`

`chats_v1` · `collage_board` · `custom_avatar_v1` · `customboards` · `debts` · `diary_books_v1`

`diary_entries_v1` · `diary_insights_v1` · `envelopes` · `fin_accounts` · `fin_books` · `fin_curs`

`fin_fs` · `fin_ops` · `fin_projects` · `fin_recurring` · `fin_tomb` · `flowPgCovers`

`flowcardskin` · `flowprotheme` · `flowtheme` · `folder_widgets` · `folderopts` · `folders_cfg`

`folders_deleted_v1` · `folders_order` · `folderview` · `forcedesktop` · `forcemobile` · `fx_cfg`

`fx_mode` · `fx_say` · `goals_data` · `hero_look` · `home_glass_on` · `home_tabs_del`

`home_tabs_v1` · `homeov` · `hometab` · `hometab_start` · `homewidgets` · `htab_chats_off`

`htabs_view` · `i18n_content_cache` · `income_cards` · `lang_pref` · `main_cur` · `patterns_chains`

`patterns_score` · `patterns_transform` · `pet_hidden` · `pet_pos` · `pet_sleep` · `readerCfg`

`ritual_board` · `sidebarcol` · `spacecanvas` · `spacecanvaszoom` · `spacefull` · `spaces_map_v2`

`spaceview` · `spacewide` · `spend` · `switcher_style` · `ui_mode` · `upgrade_profile_v1`

`values_state` · `vision_v1` · `wish_active_days_v1` · `wish_price` · `wishes_board` · `wl_prefs`

`work_blocks` · `work_cfg` · `work_extras` · `work_sessions` · `world_game`

## Сутності по файлах

Посилання виду `файл:рядок` — клікабельні.

### `desktop/main.js` — 14 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `path` | значення | `desktop/main.js:7` |
| `fs` | значення | `desktop/main.js:8` |
| `DIST` | значення | `desktop/main.js:12` |
| `START` | значення | `desktop/main.js:13` |
| `stateFile` | функція | `desktop/main.js:28` |
| `loadState` | функція | `desktop/main.js:30` |
| `saveState` | функція | `desktop/main.js:40` |
| `mainWindow` | значення | `desktop/main.js:47` |
| `pendingAuthUrl` | значення | `desktop/main.js:58` |
| `authReady` | значення | `desktop/main.js:59` |
| `deliverAuth` | функція | `desktop/main.js:61` |
| `AUTH_PREFIX` | значення | `desktop/main.js:77` |
| `createWindow` | функція | `desktop/main.js:103` |
| `watchSources` | функція | `desktop/main.js:180` |

### `desktop/preload.js` — порожньо на верхньому рівні

### `src/scripts/01-crash-screen.js` — 14 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `BUILD` | значення | `src/scripts/01-crash-screen.js:9` |
| `KEY` | значення | `src/scripts/01-crash-screen.js:18` |
| `read` | функція | `src/scripts/01-crash-screen.js:19` |
| `add` | функція | `src/scripts/01-crash-screen.js:22` |
| `pad` | функція | `src/scripts/01-crash-screen.js:32` |
| `when` | функція | `src/scripts/01-crash-screen.js:33` |
| `text` | функція | `src/scripts/01-crash-screen.js:35` |
| `window.flowErrLog` | обʼєкт | `src/scripts/01-crash-screen.js:43` |
| `box` | значення | `src/scripts/01-crash-screen.js:48` |
| `show` | функція | `src/scripts/01-crash-screen.js:49` |
| `devOn` | функція | `src/scripts/01-crash-screen.js:77` |
| `QUIET` | значення | `src/scripts/01-crash-screen.js:83` |
| `quiet` | функція | `src/scripts/01-crash-screen.js:84` |
| `report` | функція | `src/scripts/01-crash-screen.js:100` |

### `src/scripts/03-quota-banner.js` — 2 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `window.__quotaHit` | значення | `src/scripts/03-quota-banner.js:2` |
| `window.showQuotaBanner` | функція | `src/scripts/03-quota-banner.js:6` |

### `src/scripts/04-boot-skeleton.js` — 4 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `html` | значення | `src/scripts/04-boot-skeleton.js:11` |
| `hasSession` | значення | `src/scripts/04-boot-skeleton.js:12` |
| `done` | функція | `src/scripts/04-boot-skeleton.js:17` |
| `timer` | значення | `src/scripts/04-boot-skeleton.js:18` |

### `src/scripts/21-newyear-countdown.js` — 15 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `MONTHS` | масив | `src/scripts/21-newyear-countdown.js:3` |
| `midnight` | функція | `src/scripts/21-newyear-countdown.js:4` |
| `targetDate` | функція | `src/scripts/21-newyear-countdown.js:5` |
| `daysInYear` | функція | `src/scripts/21-newyear-countdown.js:6` |
| `pointB` | функція | `src/scripts/21-newyear-countdown.js:10` |
| `runEnd` | функція | `src/scripts/21-newyear-countdown.js:22` |
| `goalEnd` | функція | `src/scripts/21-newyear-countdown.js:26` |
| `tickWidget` | функція | `src/scripts/21-newyear-countdown.js:33` |
| `window.__nycTap` | функція | `src/scripts/21-newyear-countdown.js:56` |
| `curView` | значення | `src/scripts/21-newyear-countdown.js:64` |
| `tickHero` | функція | `src/scripts/21-newyear-countdown.js:65` |
| `renderView` | функція | `src/scripts/21-newyear-countdown.js:85` |
| `refreshScreen` | функція | `src/scripts/21-newyear-countdown.js:140` |
| `window.__nycRefresh` | значення | `src/scripts/21-newyear-countdown.js:141` |
| `window.goNYC` | функція | `src/scripts/21-newyear-countdown.js:162` |

### `src/scripts/40-pets-3d.js` — порожньо на верхньому рівні

### `src/scripts/41-theme-layer.js` — порожньо на верхньому рівні

### `src/scripts/42-voice-island.js` — порожньо на верхньому рівні

### `src/scripts/core/00-i18n.js` — 1 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `window.i18n` | значення | `src/scripts/core/00-i18n.js:16` |

### `src/scripts/core/00a-i18n-uk.js` — порожньо на верхньому рівні

### `src/scripts/core/00b-i18n-en.js` — порожньо на верхньому рівні

### `src/scripts/core/01-base.js` — 44 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `visInterval` | функція | `src/scripts/core/01-base.js:52` |
| `window.visInterval` | значення | `src/scripts/core/01-base.js:62` |
| `ymdLocal` | функція | `src/scripts/core/01-base.js:67` |
| `ymLocal` | функція | `src/scripts/core/01-base.js:69` |
| `window.ymdLocal` | значення | `src/scripts/core/01-base.js:70` |
| `esc` | функція | `src/scripts/core/01-base.js:75` |
| `fmt` | функція | `src/scripts/core/01-base.js:76` |
| `pluralUk` | функція | `src/scripts/core/01-base.js:81` |
| `window.pluralUk` | значення | `src/scripts/core/01-base.js:88` |
| `safeEmoji` | функція | `src/scripts/core/01-base.js:95` |
| `window.safeEmoji` | значення | `src/scripts/core/01-base.js:100` |
| `safeColor` | функція | `src/scripts/core/01-base.js:106` |
| `window.safeColor` | значення | `src/scripts/core/01-base.js:111` |
| `fqBlock` | функція | `src/scripts/core/01-base.js:119` |
| `fqEmpty` | функція | `src/scripts/core/01-base.js:135` |
| `window.fqBlock` | значення | `src/scripts/core/01-base.js:138` |
| `window.FLOW_KEYS` | масив | `src/scripts/core/01-base.js:147` |
| `window.FLOW_RAW_KEYS` | масив | `src/scripts/core/01-base.js:227` |
| `getLang` | функція | `src/scripts/core/01-base.js:246` |
| `setLang` | функція | `src/scripts/core/01-base.js:247` |
| `window.__flowLang` | значення | `src/scripts/core/01-base.js:248` |
| `window.flowLang` | значення | `src/scripts/core/01-base.js:249` |
| `window.flowSetLang` | значення | `src/scripts/core/01-base.js:250` |
| `I18N_DICT` | обʼєкт | `src/scripts/core/01-base.js:255` |
| `I18N_WORDS` | масив | `src/scripts/core/01-base.js:355` |
| `WORDS_ON` | значення | `src/scripts/core/01-base.js:387` |
| `window.i18nWords` | функція | `src/scripts/core/01-base.js:388` |
| `wordLevelTranslate` | функція | `src/scripts/core/01-base.js:389` |
| `I18N_NO_TOUCH` | обʼєкт | `src/scripts/core/01-base.js:405` |
| `translateNode` | функція | `src/scripts/core/01-base.js:408` |
| `i18nApply` | функція | `src/scripts/core/01-base.js:431` |
| `window.i18nApply` | значення | `src/scripts/core/01-base.js:435` |
| `i18nBlocked` | функція | `src/scripts/core/01-base.js:439` |
| `raf` | значення | `src/scripts/core/01-base.js:449` |
| `flush` | функція | `src/scripts/core/01-base.js:450` |
| `mo` | функція | `src/scripts/core/01-base.js:457` |
| `contentTranslateOn` | функція | `src/scripts/core/01-base.js:478` |
| `window.flowContentTranslateOn` | значення | `src/scripts/core/01-base.js:481` |
| `hash` | функція | `src/scripts/core/01-base.js:482` |
| `cacheGet` | функція | `src/scripts/core/01-base.js:483` |
| `window.flowTranslateContent` | функція | `src/scripts/core/01-base.js:488` |
| `window.__flowErrors` | масив | `src/scripts/core/01-base.js:504` |
| `push` | функція | `src/scripts/core/01-base.js:505` |
| `window.flowErrors` | функція | `src/scripts/core/01-base.js:514` |

### `src/scripts/core/02-storage.js` — 228 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `FLAG` | значення | `src/scripts/core/02-storage.js:11` |
| `LP` | значення | `src/scripts/core/02-storage.js:24` |
| `window.__flowSync` | обʼєкт | `src/scripts/core/02-storage.js:25` |
| `setSync` | функція | `src/scripts/core/02-storage.js:27` |
| `wrap` | функція | `src/scripts/core/02-storage.js:34` |
| `unwrap` | функція | `src/scripts/core/02-storage.js:38` |
| `SCHEMAS` | обʼєкт | `src/scripts/core/02-storage.js:54` |
| `MIGRATIONS` | обʼєкт | `src/scripts/core/02-storage.js:64` |
| `readSv` | функція | `src/scripts/core/02-storage.js:80` |
| `migrateParsed` | функція | `src/scripts/core/02-storage.js:87` |
| `stampSv` | функція | `src/scripts/core/02-storage.js:102` |
| `unstampSv` | функція | `src/scripts/core/02-storage.js:115` |
| `lcGet` | функція | `src/scripts/core/02-storage.js:123` |
| `isQuotaErr` | функція | `src/scripts/core/02-storage.js:125` |
| `purgeDisposable` | функція | `src/scripts/core/02-storage.js:130` |
| `lcSet` | функція | `src/scripts/core/02-storage.js:146` |
| `lcDel` | функція | `src/scripts/core/02-storage.js:169` |
| `NP` | значення | `src/scripts/core/02-storage.js:185` |
| `npTimers` | обʼєкт | `src/scripts/core/02-storage.js:193` |
| `npFails` | значення | `src/scripts/core/02-storage.js:194` |
| `npReady` | функція | `src/scripts/core/02-storage.js:198` |
| `npWrite` | функція | `src/scripts/core/02-storage.js:200` |
| `npDel` | функція | `src/scripts/core/02-storage.js:218` |
| `NP_WIPED` | значення | `src/scripts/core/02-storage.js:232` |
| `npWipeAll` | функція | `src/scripts/core/02-storage.js:233` |
| `npHydrate` | функція | `src/scripts/core/02-storage.js:253` |
| `npSeed` | функція | `src/scripts/core/02-storage.js:289` |
| `window.storage` | обʼєкт | `src/scripts/core/02-storage.js:306` |
| `SB_URL` | значення | `src/scripts/core/02-storage.js:401` |
| `SB_KEY` | значення | `src/scripts/core/02-storage.js:402` |
| `sb` | значення | `src/scripts/core/02-storage.js:403` |
| `RESET_KEY` | значення | `src/scripts/core/02-storage.js:408` |
| `window.FLOW_RESET_SEEN` | значення | `src/scripts/core/02-storage.js:409` |
| `window.FLOW_RESET_KEEP` | масив | `src/scripts/core/02-storage.js:410` |
| `sbBatchCache` | значення | `src/scripts/core/02-storage.js:413` |
| `sbBatchTs` | обʼєкт | `src/scripts/core/02-storage.js:414` |
| `sbBatchRaw` | обʼєкт | `src/scripts/core/02-storage.js:415` |
| `sbSeen` | обʼєкт | `src/scripts/core/02-storage.js:416` |
| `window.__sbReady` | значення | `src/scripts/core/02-storage.js:417` |
| `OWNER_KEY` | значення | `src/scripts/core/02-storage.js:436` |
| `sbOwnerRead` | функція | `src/scripts/core/02-storage.js:437` |
| `sbPastUsers` | функція | `src/scripts/core/02-storage.js:442` |
| `sbForeign` | значення | `src/scripts/core/02-storage.js:448` |
| `sbTabOwner` | значення | `src/scripts/core/02-storage.js:449` |
| `sbReloading` | значення | `src/scripts/core/02-storage.js:450` |
| `sbReloadTab` | функція | `src/scripts/core/02-storage.js:451` |
| `sbSetUser` | функція | `src/scripts/core/02-storage.js:456` |
| `sbOutboxMine` | функція | `src/scripts/core/02-storage.js:494` |
| `loadSupabaseLib` | функція | `src/scripts/core/02-storage.js:505` |
| `sbReadyEvt` | функція | `src/scripts/core/02-storage.js:525` |
| `sbInit` | функція | `src/scripts/core/02-storage.js:526` |
| `window.sbUser` | функція | `src/scripts/core/02-storage.js:627` |
| `sbFromCloud` | функція | `src/scripts/core/02-storage.js:637` |
| `sbToCloud` | функція | `src/scripts/core/02-storage.js:638` |
| `SB_MERGE` | обʼєкт | `src/scripts/core/02-storage.js:661` |
| `SB_BASE_P` | значення | `src/scripts/core/02-storage.js:671` |
| `sbStable` | функція | `src/scripts/core/02-storage.js:673` |
| `sbHash` | функція | `src/scripts/core/02-storage.js:680` |
| `sbFolderHash` | функція | `src/scripts/core/02-storage.js:689` |
| `sbChatHash` | функція | `src/scripts/core/02-storage.js:696` |
| `sbPlainHash` | функція | `src/scripts/core/02-storage.js:703` |
| `sbKind` | функція | `src/scripts/core/02-storage.js:708` |
| `sbIsPlain` | функція | `src/scripts/core/02-storage.js:709` |
| `sbItemHash` | функція | `src/scripts/core/02-storage.js:710` |
| `sbIdOf` | функція | `src/scripts/core/02-storage.js:711` |
| `sbListKeys` | функція | `src/scripts/core/02-storage.js:715` |
| `sbKeysFor` | функція | `src/scripts/core/02-storage.js:723` |
| `sbApplyTookList` | функція | `src/scripts/core/02-storage.js:729` |
| `sbDiaFlat` | функція | `src/scripts/core/02-storage.js:750` |
| `sbDiaUnflat` | функція | `src/scripts/core/02-storage.js:771` |
| `sbDiaOrder` | функція | `src/scripts/core/02-storage.js:786` |
| `sbItemHashes` | функція | `src/scripts/core/02-storage.js:794` |
| `sbBaseGet` | функція | `src/scripts/core/02-storage.js:804` |
| `sbBaseSet` | функція | `src/scripts/core/02-storage.js:811` |
| `sbLastMerge` | обʼєкт | `src/scripts/core/02-storage.js:822` |
| `window.sbBaseAdopt` | функція | `src/scripts/core/02-storage.js:823` |
| `sbForgetNext` | обʼєкт | `src/scripts/core/02-storage.js:840` |
| `window.sbBaseForget` | функція | `src/scripts/core/02-storage.js:841` |
| `sbForgetDone` | функція | `src/scripts/core/02-storage.js:847` |
| `sbMergeBoard` | функція | `src/scripts/core/02-storage.js:856` |
| `sbMergeList` | функція | `src/scripts/core/02-storage.js:879` |
| `sbMergeDiary` | функція | `src/scripts/core/02-storage.js:904` |
| `sbMerge` | функція | `src/scripts/core/02-storage.js:928` |
| `window.sbRestInfo` | функція | `src/scripts/core/02-storage.js:940` |
| `window.sbAccessToken` | функція | `src/scripts/core/02-storage.js:941` |
| `sbPrefetchAll` | функція | `src/scripts/core/02-storage.js:950` |
| `sbLocalVersion` | функція | `src/scripts/core/02-storage.js:966` |
| `window.sbPrefetchAll` | значення | `src/scripts/core/02-storage.js:974` |
| `window.sbCloudHas` | функція | `src/scripts/core/02-storage.js:981` |
| `window.sbCloudFresher` | функція | `src/scripts/core/02-storage.js:982` |
| `window.sbCacheLocal` | функція | `src/scripts/core/02-storage.js:996` |
| `sbCacheFresh` | функція | `src/scripts/core/02-storage.js:1002` |
| `sbIsEmptyVal` | функція | `src/scripts/core/02-storage.js:1024` |
| `window.sbDataTrusted` | функція | `src/scripts/core/02-storage.js:1039` |
| `keyRead` | обʼєкт | `src/scripts/core/02-storage.js:1055` |
| `keyMark` | обʼєкт | `src/scripts/core/02-storage.js:1056` |
| `keyRecon` | обʼєкт | `src/scripts/core/02-storage.js:1057` |
| `keyPending` | обʼєкт | `src/scripts/core/02-storage.js:1058` |
| `sbLastGot` | обʼєкт | `src/scripts/core/02-storage.js:1059` |
| `autoDepth` | значення | `src/scripts/core/02-storage.js:1060` |
| `sbReconciled` | функція | `src/scripts/core/02-storage.js:1061` |
| `window.storeMarkRead` | функція | `src/scripts/core/02-storage.js:1063` |
| `window.storeKeyReady` | функція | `src/scripts/core/02-storage.js:1083` |
| `window.storeAutoBegin` | функція | `src/scripts/core/02-storage.js:1093` |
| `window.storeAuto` | функція | `src/scripts/core/02-storage.js:1097` |
| `sbWriteMeta` | функція | `src/scripts/core/02-storage.js:1114` |
| `sbMergeHeld` | функція | `src/scripts/core/02-storage.js:1146` |
| `HK_PREFIX` | значення | `src/scripts/core/02-storage.js:1188` |
| `HW_PREFIX` | значення | `src/scripts/core/02-storage.js:1189` |
| `HM_PREFIX` | значення | `src/scripts/core/02-storage.js:1190` |
| `sbKeepHeld` | функція | `src/scripts/core/02-storage.js:1191` |
| `sbKeepMerged` | функція | `src/scripts/core/02-storage.js:1208` |
| `sbReconcile` | функція | `src/scripts/core/02-storage.js:1223` |
| `sbCommitReconciled` | функція | `src/scripts/core/02-storage.js:1244` |
| `sbSigningIn` | значення | `src/scripts/core/02-storage.js:1265` |
| `window.sbSignInGoogle` | функція | `src/scripts/core/02-storage.js:1266` |
| `window.sbSignOut` | функція | `src/scripts/core/02-storage.js:1389` |
| `origGet` | значення | `src/scripts/core/02-storage.js:1427` |
| `origSet` | значення | `src/scripts/core/02-storage.js:1428` |
| `origDelete` | значення | `src/scripts/core/02-storage.js:1429` |
| `origList` | значення | `src/scripts/core/02-storage.js:1430` |
| `sbGet` | функція | `src/scripts/core/02-storage.js:1432` |
| `sbWriteQueue` | обʼєкт | `src/scripts/core/02-storage.js:1504` |
| `sbWriteTimer` | значення | `src/scripts/core/02-storage.js:1505` |
| `sbInFlight` | обʼєкт | `src/scripts/core/02-storage.js:1511` |
| `sbFlushSeq` | значення | `src/scripts/core/02-storage.js:1517` |
| `sbDoneSeq` | обʼєкт | `src/scripts/core/02-storage.js:1518` |
| `sbOutboxSave` | функція | `src/scripts/core/02-storage.js:1521` |
| `sbOutboxTimer` | значення | `src/scripts/core/02-storage.js:1545` |
| `sbOutboxKeys` | обʼєкт | `src/scripts/core/02-storage.js:1546` |
| `sbHiding` | значення | `src/scripts/core/02-storage.js:1547` |
| `sbOutboxSaveSoon` | функція | `src/scripts/core/02-storage.js:1548` |
| `sbOutboxLoad` | функція | `src/scripts/core/02-storage.js:1552` |
| `sbSyncPending` | функція | `src/scripts/core/02-storage.js:1559` |
| `sbScheduleWrite` | функція | `src/scripts/core/02-storage.js:1560` |
| `sbWriteMerged` | функція | `src/scripts/core/02-storage.js:1579` |
| `sbFlushWrites` | функція | `src/scripts/core/02-storage.js:1647` |
| `window.sbFlushWrites` | значення | `src/scripts/core/02-storage.js:1734` |
| `window.sbDropQueue` | функція | `src/scripts/core/02-storage.js:1736` |
| `sbOnHide` | функція | `src/scripts/core/02-storage.js:1743` |
| `sbPullChanged` | функція | `src/scripts/core/02-storage.js:1778` |
| `sbLastPull` | значення | `src/scripts/core/02-storage.js:1801` |
| `sbPullFresh` | функція | `src/scripts/core/02-storage.js:1802` |
| `sbPullAndLoad` | функція | `src/scripts/core/02-storage.js:1820` |
| `window.sbPullFresh` | значення | `src/scripts/core/02-storage.js:1844` |
| `window.sbPullAndLoad` | значення | `src/scripts/core/02-storage.js:1845` |
| `PH_KEY` | значення | `src/scripts/core/02-storage.js:1861` |
| `PH_PENDING` | значення | `src/scripts/core/02-storage.js:1862` |
| `phPendingGet` | функція | `src/scripts/core/02-storage.js:1863` |
| `phPendingSet` | функція | `src/scripts/core/02-storage.js:1864` |
| `phPendingAdd` | функція | `src/scripts/core/02-storage.js:1865` |
| `phPendingDrop` | функція | `src/scripts/core/02-storage.js:1866` |
| `PH_TS` | значення | `src/scripts/core/02-storage.js:1871` |
| `phTsGet` | функція | `src/scripts/core/02-storage.js:1872` |
| `phTsSet` | функція | `src/scripts/core/02-storage.js:1873` |
| `phTsDrop` | функція | `src/scripts/core/02-storage.js:1874` |
| `window.sbPhotoPush` | функція | `src/scripts/core/02-storage.js:1876` |
| `window.sbPhotoFetch` | функція | `src/scripts/core/02-storage.js:1893` |
| `window.sbPhotoList` | функція | `src/scripts/core/02-storage.js:1910` |
| `window.sbPhotoDel` | функція | `src/scripts/core/02-storage.js:1926` |
| `phSyncBusy` | значення | `src/scripts/core/02-storage.js:1936` |
| `sbPhotoSync` | функція | `src/scripts/core/02-storage.js:1937` |
| `window.sbPhotoSync` | значення | `src/scripts/core/02-storage.js:1968` |
| `window.sbWipeAll` | функція | `src/scripts/core/02-storage.js:1973` |
| `window.sbWipeData` | функція | `src/scripts/core/02-storage.js:1991` |
| `sbResetCheckEp` | функція | `src/scripts/core/02-storage.js:2044` |
| `sbResetCheck` | функція | `src/scripts/core/02-storage.js:2072` |
| `sbResetGate` | функція | `src/scripts/core/02-storage.js:2081` |
| `prefSet` | функція | `src/scripts/core/02-storage.js:2150` |
| `prefCatchupOne` | функція | `src/scripts/core/02-storage.js:2156` |
| `prefCatchReg` | обʼєкт | `src/scripts/core/02-storage.js:2192` |
| `prefCatchup` | функція | `src/scripts/core/02-storage.js:2193` |
| `window.prefCatchup` | значення | `src/scripts/core/02-storage.js:2197` |
| `window.prefCatchupAll` | функція | `src/scripts/core/02-storage.js:2198` |
| `window.prefsCaught` | функція | `src/scripts/core/02-storage.js:2211` |
| `UIMODE_KEY` | значення | `src/scripts/core/02-storage.js:2218` |
| `window.uiMode` | значення | `src/scripts/core/02-storage.js:2219` |
| `applyUiMode` | функція | `src/scripts/core/02-storage.js:2220` |
| `setUiMode` | функція | `src/scripts/core/02-storage.js:2221` |
| `window.setUiMode` | значення | `src/scripts/core/02-storage.js:2229` |
| `LP` | значення | `src/scripts/core/02-storage.js:2236` |
| `FORMAT` | значення | `src/scripts/core/02-storage.js:2237` |
| `APP` | значення | `src/scripts/core/02-storage.js:2238` |
| `ZIP_JSON` | значення | `src/scripts/core/02-storage.js:2239` |
| `isSvc` | функція | `src/scripts/core/02-storage.js:2248` |
| `RAW_DATA` | масив | `src/scripts/core/02-storage.js:2252` |
| `JSON_KEYS` | масив | `src/scripts/core/02-storage.js:2254` |
| `collect` | функція | `src/scripts/core/02-storage.js:2258` |
| `collectRaw` | функція | `src/scripts/core/02-storage.js:2275` |
| `stats` | функція | `src/scripts/core/02-storage.js:2282` |
| `phBytes` | функція | `src/scripts/core/02-storage.js:2288` |
| `signedIn` | функція | `src/scripts/core/02-storage.js:2289` |
| `photoStats` | функція | `src/scripts/core/02-storage.js:2295` |
| `gatherPhotos` | функція | `src/scripts/core/02-storage.js:2316` |
| `makeEnvelope` | функція | `src/scripts/core/02-storage.js:2343` |
| `loadZip` | функція | `src/scripts/core/02-storage.js:2356` |
| `PH_EXT` | обʼєкт | `src/scripts/core/02-storage.js:2361` |
| `dataUrlParts` | функція | `src/scripts/core/02-storage.js:2362` |
| `makeFile` | функція | `src/scripts/core/02-storage.js:2375` |
| `saveBlob` | функція | `src/scripts/core/02-storage.js:2425` |
| `saveFile` | функція | `src/scripts/core/02-storage.js:2470` |
| `photosGap` | функція | `src/scripts/core/02-storage.js:2477` |
| `tapStillFresh` | функція | `src/scripts/core/02-storage.js:2488` |
| `exportToFile` | функція | `src/scripts/core/02-storage.js:2497` |
| `snapshot` | функція | `src/scripts/core/02-storage.js:2512` |
| `restoreSnapshot` | функція | `src/scripts/core/02-storage.js:2515` |
| `unwrapVal` | функція | `src/scripts/core/02-storage.js:2523` |
| `valOf` | функція | `src/scripts/core/02-storage.js:2528` |
| `checkEnvelope` | функція | `src/scripts/core/02-storage.js:2537` |
| `plural` | функція | `src/scripts/core/02-storage.js:2555` |
| `summarize` | функція | `src/scripts/core/02-storage.js:2560` |
| `readFile` | функція | `src/scripts/core/02-storage.js:2583` |
| `inspectFile` | функція | `src/scripts/core/02-storage.js:2593` |
| `applyEnvelope` | функція | `src/scripts/core/02-storage.js:2622` |
| `pushRestored` | функція | `src/scripts/core/02-storage.js:2648` |
| `applyInspected` | функція | `src/scripts/core/02-storage.js:2677` |
| `importFromFile` | функція | `src/scripts/core/02-storage.js:2695` |
| `window.flowBackup` | обʼєкт | `src/scripts/core/02-storage.js:2701` |
| `window.flowFactoryReset` | функція | `src/scripts/core/02-storage.js:2723` |
| `window.PhotoDB` | значення | `src/scripts/core/02-storage.js:2826` |
| `window.__photoCache` | значення | `src/scripts/core/02-storage.js:2864` |
| `__phPending` | обʼєкт | `src/scripts/core/02-storage.js:2870` |
| `__photoPoke` | функція | `src/scripts/core/02-storage.js:2871` |
| `window.photoSrc` | функція | `src/scripts/core/02-storage.js:2880` |
| `window.photoIsRef` | функція | `src/scripts/core/02-storage.js:2904` |
| `window.photoWarm` | функція | `src/scripts/core/02-storage.js:2905` |
| `window.photoPut` | функція | `src/scripts/core/02-storage.js:2911` |
| `window.photoDel` | функція | `src/scripts/core/02-storage.js:2920` |

### `src/scripts/core/03-platform.js` — 18 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `CAP` | значення | `src/scripts/core/03-platform.js:9` |
| `isNative` | значення | `src/scripts/core/03-platform.js:10` |
| `window.FLOW_NATIVE` | значення | `src/scripts/core/03-platform.js:11` |
| `kind` | значення | `src/scripts/core/03-platform.js:14` |
| `haptic` | функція | `src/scripts/core/03-platform.js:20` |
| `user` | функція | `src/scripts/core/03-platform.js:23` |
| `setBgColor` | функція | `src/scripts/core/03-platform.js:26` |
| `openLink` | функція | `src/scripts/core/03-platform.js:29` |
| `diag` | функція | `src/scripts/core/03-platform.js:36` |
| `lockSwipe` | функція | `src/scripts/core/03-platform.js:40` |
| `expand` | функція | `src/scripts/core/03-platform.js:41` |
| `popup` | функція | `src/scripts/core/03-platform.js:44` |
| `window.platform` | обʼєкт | `src/scripts/core/03-platform.js:48` |
| `ua` | значення | `src/scripts/core/03-platform.js:58` |
| `ios` | значення | `src/scripts/core/03-platform.js:60` |
| `window.KB_ACC_PX` | значення | `src/scripts/core/03-platform.js:64` |
| `window.kbAcc` | функція | `src/scripts/core/03-platform.js:65` |
| `window.micDenyMsg` | функція | `src/scripts/core/03-platform.js:71` |

### `src/scripts/core/04-folders-nav.js` — 63 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `folders` | обʼєкт | `src/scripts/core/04-folders-nav.js:2` |
| `order` | масив | `src/scripts/core/04-folders-nav.js:6` |
| `currentFolderKey` | значення | `src/scripts/core/04-folders-nav.js:7` |
| `CUSTOM_AV_KEY` | значення | `src/scripts/core/04-folders-nav.js:10` |
| `customAvatar` | значення | `src/scripts/core/04-folders-nav.js:11` |
| `saveCustomAvatar` | функція | `src/scripts/core/04-folders-nav.js:12` |
| `FKEY` | значення | `src/scripts/core/04-folders-nav.js:13` |
| `FOLDER_COLORS` | масив | `src/scripts/core/04-folders-nav.js:14` |
| `FOLDER_EMOJIS` | масив | `src/scripts/core/04-folders-nav.js:15` |
| `EMOJI_ICON` | обʼєкт | `src/scripts/core/04-folders-nav.js:18` |
| `folderIconFor` | функція | `src/scripts/core/04-folders-nav.js:55` |
| `folderIcon` | функція | `src/scripts/core/04-folders-nav.js:63` |
| `ICON_ALL` | масив | `src/scripts/core/04-folders-nav.js:66` |
| `folderDelPending` | обʼєкт | `src/scripts/core/04-folders-nav.js:82` |
| `FPRIO` | обʼєкт | `src/scripts/core/04-folders-nav.js:84` |
| `FPRIO_ORDER` | масив | `src/scripts/core/04-folders-nav.js:85` |
| `folderPrioOk` | функція | `src/scripts/core/04-folders-nav.js:86` |
| `folderPrio` | функція | `src/scripts/core/04-folders-nav.js:87` |
| `prioDot` | функція | `src/scripts/core/04-folders-nav.js:88` |
| `folderVisible` | функція | `src/scripts/core/04-folders-nav.js:89` |
| `folderDeleteLater` | функція | `src/scripts/core/04-folders-nav.js:90` |
| `folderDeleteCancel` | функція | `src/scripts/core/04-folders-nav.js:100` |
| `foldersLoaded` | значення | `src/scripts/core/04-folders-nav.js:120` |
| `markFoldersLoaded` | функція | `src/scripts/core/04-folders-nav.js:121` |
| `foldersLookFactory` | функція | `src/scripts/core/04-folders-nav.js:123` |
| `storedFolderCount` | функція | `src/scripts/core/04-folders-nav.js:128` |
| `saveFolders` | функція | `src/scripts/core/04-folders-nav.js:137` |
| `FDELKEY` | значення | `src/scripts/core/04-folders-nav.js:193` |
| `FDEL_MAX` | значення | `src/scripts/core/04-folders-nav.js:194` |
| `tombsNorm` | функція | `src/scripts/core/04-folders-nav.js:195` |
| `tombsMerge` | функція | `src/scripts/core/04-folders-nav.js:204` |
| `tombsSame` | функція | `src/scripts/core/04-folders-nav.js:209` |
| `folderTombs` | обʼєкт | `src/scripts/core/04-folders-nav.js:213` |
| `folderTombed` | функція | `src/scripts/core/04-folders-nav.js:216` |
| `saveFolderTombs` | функція | `src/scripts/core/04-folders-nav.js:217` |
| `window.folderTombsReset` | функція | `src/scripts/core/04-folders-nav.js:219` |
| `folderPurge` | функція | `src/scripts/core/04-folders-nav.js:230` |
| `folderDelete` | функція | `src/scripts/core/04-folders-nav.js:277` |
| `mergeFolderTombsRaw` | функція | `src/scripts/core/04-folders-nav.js:295` |
| `applyFolderTombsRaw` | функція | `src/scripts/core/04-folders-nav.js:304` |
| `leaveTombedFolder` | функція | `src/scripts/core/04-folders-nav.js:332` |
| `folderWidgets` | обʼєкт | `src/scripts/core/04-folders-nav.js:351` |
| `FWKEY` | значення | `src/scripts/core/04-folders-nav.js:352` |
| `saveFolderWidgets` | функція | `src/scripts/core/04-folders-nav.js:353` |
| `orderedFolderKeys` | функція | `src/scripts/core/04-folders-nav.js:355` |
| `PROJECT_STATUSES` | масив | `src/scripts/core/04-folders-nav.js:361` |
| `projStatusMeta` | функція | `src/scripts/core/04-folders-nav.js:365` |
| `folderProgress` | функція | `src/scripts/core/04-folders-nav.js:367` |
| `dueLabel` | функція | `src/scripts/core/04-folders-nav.js:379` |
| `projFolderKeys` | функція | `src/scripts/core/04-folders-nav.js:388` |
| `childFolderKeys` | функція | `src/scripts/core/04-folders-nav.js:391` |
| `topFolderKeys` | функція | `src/scripts/core/04-folders-nav.js:394` |
| `isDescendantFolder` | функція | `src/scripts/core/04-folders-nav.js:398` |
| `moveFolderTo` | функція | `src/scripts/core/04-folders-nav.js:406` |
| `goHome` | функція | `src/scripts/core/04-folders-nav.js:420` |
| `goFolder` | функція | `src/scripts/core/04-folders-nav.js:421` |
| `goDebts` | функція | `src/scripts/core/04-folders-nav.js:433` |
| `goFinance` | функція | `src/scripts/core/04-folders-nav.js:434` |
| `goEnvelopes` | функція | `src/scripts/core/04-folders-nav.js:435` |
| `goSpend` | функція | `src/scripts/core/04-folders-nav.js:436` |
| `workOrigin` | значення | `src/scripts/core/04-folders-nav.js:437` |
| `goWork` | функція | `src/scripts/core/04-folders-nav.js:440` |
| `workBack` | функція | `src/scripts/core/04-folders-nav.js:447` |

### `src/scripts/core/05-spaces.js` — 64 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `spacesMap` | обʼєкт | `src/scripts/core/05-spaces.js:9` |
| `SPMKEY` | значення | `src/scripts/core/05-spaces.js:10` |
| `saveSpacesMeta` | функція | `src/scripts/core/05-spaces.js:17` |
| `curCtx` | функція | `src/scripts/core/05-spaces.js:20` |
| `ctxBaseKey` | функція | `src/scripts/core/05-spaces.js:24` |
| `ctxDefaultMeta` | функція | `src/scripts/core/05-spaces.js:25` |
| `spacesFor` | функція | `src/scripts/core/05-spaces.js:31` |
| `activeSpaceFor` | функція | `src/scripts/core/05-spaces.js:36` |
| `keyForSpaceIn` | функція | `src/scripts/core/05-spaces.js:37` |
| `switchSpace` | функція | `src/scripts/core/05-spaces.js:40` |
| `goSpaceFor` | функція | `src/scripts/core/05-spaces.js:51` |
| `spaceFromFolder` | значення | `src/scripts/core/05-spaces.js:76` |
| `show` | функція | `src/scripts/core/05-spaces.js:79` |
| `dsbFillUser` | функція | `src/scripts/core/05-spaces.js:142` |
| `window.dsbFillUser` | значення | `src/scripts/core/05-spaces.js:166` |
| `dsbProfileSheet` | функція | `src/scripts/core/05-spaces.js:167` |
| `STG_COL` | обʼєкт | `src/scripts/core/05-spaces.js:215` |
| `STG_IC` | обʼєкт | `src/scripts/core/05-spaces.js:217` |
| `stgSvg` | функція | `src/scripts/core/05-spaces.js:245` |
| `stgIco` | функція | `src/scripts/core/05-spaces.js:249` |
| `renderSettingsCard` | функція | `src/scripts/core/05-spaces.js:264` |
| `window.renderSettingsCard` | значення | `src/scripts/core/05-spaces.js:376` |
| `openSettings` | функція | `src/scripts/core/05-spaces.js:381` |
| `window.openSettingsSheet` | значення | `src/scripts/core/05-spaces.js:388` |
| `sidebarCollapsed` | значення | `src/scripts/core/05-spaces.js:433` |
| `applyChrome` | функція | `src/scripts/core/05-spaces.js:439` |
| `homeWidgets` | значення | `src/scripts/core/05-spaces.js:455` |
| `applyHomeWidgets` | функція | `src/scripts/core/05-spaces.js:458` |
| `THEME_SETS` | обʼєкт | `src/scripts/core/05-spaces.js:483` |
| `THEME_LEGACY` | обʼєкт | `src/scripts/core/05-spaces.js:486` |
| `themeResolve` | функція | `src/scripts/core/05-spaces.js:488` |
| `THEME_META` | обʼєкт | `src/scripts/core/05-spaces.js:490` |
| `THEME_KEYS` | значення | `src/scripts/core/05-spaces.js:494` |
| `isTheme` | функція | `src/scripts/core/05-spaces.js:495` |
| `themeSetOf` | функція | `src/scripts/core/05-spaces.js:497` |
| `themeIsDark` | функція | `src/scripts/core/05-spaces.js:501` |
| `theme` | значення | `src/scripts/core/05-spaces.js:502` |
| `ACCENTS` | масив | `src/scripts/core/05-spaces.js:511` |
| `accent` | значення | `src/scripts/core/05-spaces.js:512` |
| `applyAccent` | функція | `src/scripts/core/05-spaces.js:514` |
| `setAccent` | функція | `src/scripts/core/05-spaces.js:518` |
| `applyTheme` | функція | `src/scripts/core/05-spaces.js:530` |
| `setTheme` | функція | `src/scripts/core/05-spaces.js:556` |
| `setThemeSet` | функція | `src/scripts/core/05-spaces.js:566` |
| `toggleTheme` | функція | `src/scripts/core/05-spaces.js:570` |
| `proTheme` | значення | `src/scripts/core/05-spaces.js:587` |
| `applyProTheme` | функція | `src/scripts/core/05-spaces.js:589` |
| `toggleProTheme` | функція | `src/scripts/core/05-spaces.js:595` |
| `cardSkin` | значення | `src/scripts/core/05-spaces.js:605` |
| `applyCardSkin` | функція | `src/scripts/core/05-spaces.js:607` |
| `RR_DEFS` | обʼєкт | `src/scripts/core/05-spaces.js:628` |
| `rrCfg` | функція | `src/scripts/core/05-spaces.js:629` |
| `rrSave` | функція | `src/scripts/core/05-spaces.js:634` |
| `rrCfgSheet` | функція | `src/scripts/core/05-spaces.js:635` |
| `renderRightRail` | функція | `src/scripts/core/05-spaces.js:654` |
| `goGoals` | функція | `src/scripts/core/05-spaces.js:682` |
| `prjHexToRgb` | функція | `src/scripts/core/05-spaces.js:685` |
| `prjTileHTML` | функція | `src/scripts/core/05-spaces.js:693` |
| `renderProjects` | функція | `src/scripts/core/05-spaces.js:701` |
| `goProjects` | функція | `src/scripts/core/05-spaces.js:735` |
| `goPlanner` | функція | `src/scripts/core/05-spaces.js:740` |
| `wishBackFn` | значення | `src/scripts/core/05-spaces.js:747` |
| `goWishes` | функція | `src/scripts/core/05-spaces.js:748` |
| `window.goWishes` | значення | `src/scripts/core/05-spaces.js:752` |

### `src/scripts/core/06-wishes.js` — 125 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `WICONS` | обʼєкт | `src/scripts/core/06-wishes.js:3` |
| `icoHtml` | функція | `src/scripts/core/06-wishes.js:21` |
| `actionSheet` | функція | `src/scripts/core/06-wishes.js:24` |
| `confirmSheet` | функція | `src/scripts/core/06-wishes.js:49` |
| `flowAlert` | функція | `src/scripts/core/06-wishes.js:60` |
| `WISH_KEY` | значення | `src/scripts/core/06-wishes.js:69` |
| `WISH_ACT_KEY` | значення | `src/scripts/core/06-wishes.js:70` |
| `wishes` | масив | `src/scripts/core/06-wishes.js:71` |
| `wishActiveDays` | обʼєкт | `src/scripts/core/06-wishes.js:72` |
| `loadWishes` | функція | `src/scripts/core/06-wishes.js:74` |
| `migrateWishPhotosOnce` | функція | `src/scripts/core/06-wishes.js:84` |
| `saveWishActiveDays` | функція | `src/scripts/core/06-wishes.js:100` |
| `saveWishes` | функція | `src/scripts/core/06-wishes.js:101` |
| `HOMEGLASS_KEY` | значення | `src/scripts/core/06-wishes.js:111` |
| `homeGlass` | значення | `src/scripts/core/06-wishes.js:112` |
| `loadHomeGlass` | функція | `src/scripts/core/06-wishes.js:114` |
| `applyHomeGlass` | функція | `src/scripts/core/06-wishes.js:115` |
| `WPRICE_KEY` | значення | `src/scripts/core/06-wishes.js:118` |
| `wishPrice` | значення | `src/scripts/core/06-wishes.js:119` |
| `loadWishPrice` | функція | `src/scripts/core/06-wishes.js:121` |
| `saveWishPrice` | функція | `src/scripts/core/06-wishes.js:122` |
| `wishPriceHTML` | функція | `src/scripts/core/06-wishes.js:123` |
| `bindWishPrice` | функція | `src/scripts/core/06-wishes.js:130` |
| `WISH_SLIDE_MS` | значення | `src/scripts/core/06-wishes.js:139` |
| `wishSlideTimer` | значення | `src/scripts/core/06-wishes.js:140` |
| `wishFocusXY` | функція | `src/scripts/core/06-wishes.js:147` |
| `wishFocusBg` | функція | `src/scripts/core/06-wishes.js:152` |
| `wishFocusObj` | функція | `src/scripts/core/06-wishes.js:153` |
| `wishFocusEditor` | функція | `src/scripts/core/06-wishes.js:154` |
| `window.wishFocusEditor` | значення | `src/scripts/core/06-wishes.js:213` |
| `updateSummaryBg` | функція | `src/scripts/core/06-wishes.js:215` |
| `compressImage` | функція | `src/scripts/core/06-wishes.js:284` |
| `pickWishPhoto` | функція | `src/scripts/core/06-wishes.js:305` |
| `replaceWishPhoto` | функція | `src/scripts/core/06-wishes.js:348` |
| `askWishCap` | функція | `src/scripts/core/06-wishes.js:372` |
| `openWishCard` | функція | `src/scripts/core/06-wishes.js:378` |
| `WISH_WOOP` | масив | `src/scripts/core/06-wishes.js:462` |
| `wishWoopSet` | функція | `src/scripts/core/06-wishes.js:468` |
| `WISH_PATH` | масив | `src/scripts/core/06-wishes.js:477` |
| `wishPathVal` | функція | `src/scripts/core/06-wishes.js:483` |
| `wishPathSet` | функція | `src/scripts/core/06-wishes.js:490` |
| `wishLogSet` | функція | `src/scripts/core/06-wishes.js:500` |
| `wishPathHTML` | функція | `src/scripts/core/06-wishes.js:508` |
| `pickProofPhoto` | функція | `src/scripts/core/06-wishes.js:544` |
| `delWish` | функція | `src/scripts/core/06-wishes.js:551` |
| `parseVideo` | функція | `src/scripts/core/06-wishes.js:566` |
| `addWishVideo` | функція | `src/scripts/core/06-wishes.js:584` |
| `setWishCover` | функція | `src/scripts/core/06-wishes.js:609` |
| `openWishVideo` | функція | `src/scripts/core/06-wishes.js:626` |
| `openWishMenu` | функція | `src/scripts/core/06-wishes.js:638` |
| `moveWish` | функція | `src/scripts/core/06-wishes.js:668` |
| `wishToGoal` | функція | `src/scripts/core/06-wishes.js:676` |
| `RIT_KEY` | значення | `src/scripts/core/06-wishes.js:704` |
| `RIT` | обʼєкт | `src/scripts/core/06-wishes.js:705` |
| `RIT_STEPS_KEY` | значення | `src/scripts/core/06-wishes.js:709` |
| `RIT_STEPS` | значення | `src/scripts/core/06-wishes.js:710` |
| `loadRitual` | функція | `src/scripts/core/06-wishes.js:716` |
| `saveRitual` | функція | `src/scripts/core/06-wishes.js:723` |
| `saveRitSteps` | функція | `src/scripts/core/06-wishes.js:724` |
| `__ritLoad` | значення | `src/scripts/core/06-wishes.js:725` |
| `ritualRerender` | функція | `src/scripts/core/06-wishes.js:727` |
| `ritualSheet` | функція | `src/scripts/core/06-wishes.js:737` |
| `goRitual` | функція | `src/scripts/core/06-wishes.js:753` |
| `ritCtx` | значення | `src/scripts/core/06-wishes.js:778` |
| `ritWithCtx` | функція | `src/scripts/core/06-wishes.js:779` |
| `ritDaysObj` | функція | `src/scripts/core/06-wishes.js:782` |
| `ritDay` | функція | `src/scripts/core/06-wishes.js:787` |
| `ritDs` | функція | `src/scripts/core/06-wishes.js:788` |
| `ritStreak` | функція | `src/scripts/core/06-wishes.js:789` |
| `ytId` | функція | `src/scripts/core/06-wishes.js:804` |
| `fmtDur` | функція | `src/scripts/core/06-wishes.js:805` |
| `ritRec` | значення | `src/scripts/core/06-wishes.js:808` |
| `ritStopAll` | функція | `src/scripts/core/06-wishes.js:809` |
| `ritRecord` | функція | `src/scripts/core/06-wishes.js:811` |
| `ritPlay` | функція | `src/scripts/core/06-wishes.js:850` |
| `ritMixPlay` | функція | `src/scripts/core/06-wishes.js:851` |
| `ritFieldMic` | функція | `src/scripts/core/06-wishes.js:860` |
| `ritMixMenu` | функція | `src/scripts/core/06-wishes.js:870` |
| `ritAddLink` | функція | `src/scripts/core/06-wishes.js:879` |
| `ritLinkMenu` | функція | `src/scripts/core/06-wishes.js:889` |
| `RIT_CAT` | обʼєкт | `src/scripts/core/06-wishes.js:902` |
| `RIT_TPL` | масив | `src/scripts/core/06-wishes.js:930` |
| `ritEn` | функція | `src/scripts/core/06-wishes.js:945` |
| `ritLoc` | функція | `src/scripts/core/06-wishes.js:946` |
| `RIT_TY` | обʼєкт | `src/scripts/core/06-wishes.js:948` |
| `ritCleanStep` | функція | `src/scripts/core/06-wishes.js:950` |
| `RIT_MORNING_ONLY` | масив | `src/scripts/core/06-wishes.js:961` |
| `ritSteps` | функція | `src/scripts/core/06-wishes.js:962` |
| `RIT_OWN_IC` | обʼєкт | `src/scripts/core/06-wishes.js:968` |
| `ritCat` | функція | `src/scripts/core/06-wishes.js:969` |
| `ritMeta` | функція | `src/scripts/core/06-wishes.js:970` |
| `ritAudioKey` | функція | `src/scripts/core/06-wishes.js:973` |
| `ritStepDone` | функція | `src/scripts/core/06-wishes.js:974` |
| `ritTouch` | функція | `src/scripts/core/06-wishes.js:981` |
| `ritSaveToday` | функція | `src/scripts/core/06-wishes.js:982` |
| `ritTplName` | функція | `src/scripts/core/06-wishes.js:987` |
| `ritStepHTML` | функція | `src/scripts/core/06-wishes.js:994` |
| `ritMixHTML` | функція | `src/scripts/core/06-wishes.js:1019` |
| `ritLinksHTML` | функція | `src/scripts/core/06-wishes.js:1030` |
| `ritualInnerHTML` | функція | `src/scripts/core/06-wishes.js:1043` |
| `ritualBind` | функція | `src/scripts/core/06-wishes.js:1069` |
| `ritEditor` | функція | `src/scripts/core/06-wishes.js:1136` |
| `RPH_ICON` | значення | `src/scripts/core/06-wishes.js:1219` |
| `ritPhotoCardHTML` | функція | `src/scripts/core/06-wishes.js:1220` |
| `ritPhotoTap` | функція | `src/scripts/core/06-wishes.js:1234` |
| `ritSavePhoto` | функція | `src/scripts/core/06-wishes.js:1250` |
| `ritPhotoMenu` | функція | `src/scripts/core/06-wishes.js:1263` |
| `rmomTimer` | значення | `src/scripts/core/06-wishes.js:1272` |
| `ritEnterMoment` | функція | `src/scripts/core/06-wishes.js:1277` |
| `ritMixRecTap` | функція | `src/scripts/core/06-wishes.js:1341` |
| `ritMixLongOrRec` | функція | `src/scripts/core/06-wishes.js:1342` |
| `CLG_KEY` | значення | `src/scripts/core/06-wishes.js:1350` |
| `collage` | масив | `src/scripts/core/06-wishes.js:1351` |
| `loadCollage` | функція | `src/scripts/core/06-wishes.js:1353` |
| `saveCollage` | функція | `src/scripts/core/06-wishes.js:1355` |
| `goCollage` | функція | `src/scripts/core/06-wishes.js:1358` |
| `clgPickPhotos` | функція | `src/scripts/core/06-wishes.js:1361` |
| `clgImportWishes` | функція | `src/scripts/core/06-wishes.js:1376` |
| `clgMenu` | функція | `src/scripts/core/06-wishes.js:1387` |
| `renderCollage` | функція | `src/scripts/core/06-wishes.js:1400` |
| `clgWrap` | функція | `src/scripts/core/06-wishes.js:1457` |
| `clgWallpaper` | функція | `src/scripts/core/06-wishes.js:1463` |
| `wishDateInfo` | функція | `src/scripts/core/06-wishes.js:1537` |
| `renderWishDeck` | функція | `src/scripts/core/06-wishes.js:1556` |
| `renderWishes` | функція | `src/scripts/core/06-wishes.js:1648` |

### `src/scripts/core/07-values.js` — 4 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `VAL_KEY` | значення | `src/scripts/core/07-values.js:5` |
| `valState` | обʼєкт | `src/scripts/core/07-values.js:6` |
| `loadValues` | функція | `src/scripts/core/07-values.js:18` |
| `todayStr` | функція | `src/scripts/core/07-values.js:21` |

### `src/scripts/core/08-finance.js` — 149 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `envelopes` | масив | `src/scripts/core/08-finance.js:2` |
| `ENVKEY` | значення | `src/scripts/core/08-finance.js:3` |
| `saveEnvelopes` | функція | `src/scripts/core/08-finance.js:4` |
| `envMigrate` | функція | `src/scripts/core/08-finance.js:10` |
| `envSaved` | функція | `src/scripts/core/08-finance.js:18` |
| `envTotalSaved` | функція | `src/scripts/core/08-finance.js:19` |
| `envCur` | функція | `src/scripts/core/08-finance.js:23` |
| `envIdle` | функція | `src/scripts/core/08-finance.js:25` |
| `envCurOdd` | функція | `src/scripts/core/08-finance.js:30` |
| `curFree` | функція | `src/scripts/core/08-finance.js:32` |
| `envAddOp` | функція | `src/scripts/core/08-finance.js:34` |
| `envDelOp` | функція | `src/scripts/core/08-finance.js:53` |
| `finOps` | масив | `src/scripts/core/08-finance.js:63` |
| `FINOPKEY` | значення | `src/scripts/core/08-finance.js:64` |
| `saveFinOps` | функція | `src/scripts/core/08-finance.js:65` |
| `window.flowSearchFin` | функція | `src/scripts/core/08-finance.js:67` |
| `recurring` | масив | `src/scripts/core/08-finance.js:69` |
| `RECKEY` | значення | `src/scripts/core/08-finance.js:70` |
| `saveRecurring` | функція | `src/scripts/core/08-finance.js:71` |
| `WALLET_ID` | значення | `src/scripts/core/08-finance.js:79` |
| `cards` | масив | `src/scripts/core/08-finance.js:80` |
| `saveCards` | функція | `src/scripts/core/08-finance.js:81` |
| `walletCard` | функція | `src/scripts/core/08-finance.js:82` |
| `opCur` | функція | `src/scripts/core/08-finance.js:87` |
| `opMain` | функція | `src/scripts/core/08-finance.js:88` |
| `walletOps` | функція | `src/scripts/core/08-finance.js:91` |
| `opIsStart` | функція | `src/scripts/core/08-finance.js:103` |
| `startClean` | функція | `src/scripts/core/08-finance.js:104` |
| `startSrcSet` | функція | `src/scripts/core/08-finance.js:115` |
| `startMoved` | функція | `src/scripts/core/08-finance.js:116` |
| `startList` | функція | `src/scripts/core/08-finance.js:118` |
| `startOf` | функція | `src/scripts/core/08-finance.js:120` |
| `startLegacy` | функція | `src/scripts/core/08-finance.js:122` |
| `startHas` | функція | `src/scripts/core/08-finance.js:124` |
| `startAccRec` | функція | `src/scripts/core/08-finance.js:125` |
| `START_SRC_MAX` | значення | `src/scripts/core/08-finance.js:134` |
| `startMigrate` | функція | `src/scripts/core/08-finance.js:135` |
| `startAmt` | функція | `src/scripts/core/08-finance.js:162` |
| `startSet` | функція | `src/scripts/core/08-finance.js:166` |
| `startRemove` | функція | `src/scripts/core/08-finance.js:187` |
| `startRestore` | функція | `src/scripts/core/08-finance.js:201` |
| `ACCKEY` | значення | `src/scripts/core/08-finance.js:214` |
| `accounts` | масив | `src/scripts/core/08-finance.js:215` |
| `keepExtras` | функція | `src/scripts/core/08-finance.js:219` |
| `ACC_KNOWN` | масив | `src/scripts/core/08-finance.js:234` |
| `accClean` | функція | `src/scripts/core/08-finance.js:235` |
| `saveAccounts` | функція | `src/scripts/core/08-finance.js:241` |
| `finApplyRemote` | функція | `src/scripts/core/08-finance.js:246` |
| `finRedraw` | функція | `src/scripts/core/08-finance.js:251` |
| `window.__finOpsApplyRemote` | функція | `src/scripts/core/08-finance.js:252` |
| `window.__finAccApplyRemote` | функція | `src/scripts/core/08-finance.js:257` |
| `accOf` | функція | `src/scripts/core/08-finance.js:266` |
| `accList` | функція | `src/scripts/core/08-finance.js:267` |
| `accById` | функція | `src/scripts/core/08-finance.js:274` |
| `BOOKKEY` | значення | `src/scripts/core/08-finance.js:279` |
| `books` | масив | `src/scripts/core/08-finance.js:280` |
| `bookClean` | функція | `src/scripts/core/08-finance.js:281` |
| `saveBooks` | функція | `src/scripts/core/08-finance.js:283` |
| `bookList` | функція | `src/scripts/core/08-finance.js:284` |
| `booksOn` | функція | `src/scripts/core/08-finance.js:285` |
| `bookOf` | функція | `src/scripts/core/08-finance.js:286` |
| `bookActive` | функція | `src/scripts/core/08-finance.js:287` |
| `opInBook` | функція | `src/scripts/core/08-finance.js:289` |
| `bookBalance` | функція | `src/scripts/core/08-finance.js:292` |
| `bookSpendable` | функція | `src/scripts/core/08-finance.js:293` |
| `bookFirstAcc` | функція | `src/scripts/core/08-finance.js:294` |
| `accBalance` | функція | `src/scripts/core/08-finance.js:295` |
| `walletSpendable` | функція | `src/scripts/core/08-finance.js:297` |
| `accTrusted` | функція | `src/scripts/core/08-finance.js:298` |
| `accTransfer` | функція | `src/scripts/core/08-finance.js:300` |
| `walletBalance` | функція | `src/scripts/core/08-finance.js:312` |
| `mainCard` | функція | `src/scripts/core/08-finance.js:314` |
| `cardById` | функція | `src/scripts/core/08-finance.js:315` |
| `cardSym` | функція | `src/scripts/core/08-finance.js:316` |
| `cardBalance` | функція | `src/scripts/core/08-finance.js:317` |
| `incomeSummary` | функція | `src/scripts/core/08-finance.js:318` |
| `CUR_LIST` | обʼєкт | `src/scripts/core/08-finance.js:325` |
| `curLocale` | функція | `src/scripts/core/08-finance.js:326` |
| `mainCur` | функція | `src/scripts/core/08-finance.js:328` |
| `curOk` | функція | `src/scripts/core/08-finance.js:335` |
| `curKey` | функція | `src/scripts/core/08-finance.js:337` |
| `curSym` | функція | `src/scripts/core/08-finance.js:338` |
| `money` | функція | `src/scripts/core/08-finance.js:340` |
| `moneyK` | функція | `src/scripts/core/08-finance.js:342` |
| `curLocked` | функція | `src/scripts/core/08-finance.js:349` |
| `setMainCur` | функція | `src/scripts/core/08-finance.js:355` |
| `CUR_MV_KEYS` | масив | `src/scripts/core/08-finance.js:367` |
| `curMvTrusted` | функція | `src/scripts/core/08-finance.js:368` |
| `curMvGuest` | функція | `src/scripts/core/08-finance.js:373` |
| `curMvTargets` | функція | `src/scripts/core/08-finance.js:375` |
| `curMvCounts` | функція | `src/scripts/core/08-finance.js:385` |
| `curSetMainRaw` | функція | `src/scripts/core/08-finance.js:386` |
| `curMvSaveAll` | функція | `src/scripts/core/08-finance.js:390` |
| `curMvRerender` | функція | `src/scripts/core/08-finance.js:391` |
| `curChangeMove` | функція | `src/scripts/core/08-finance.js:393` |
| `curRelabel` | функція | `src/scripts/core/08-finance.js:408` |
| `curMvAll` | функція | `src/scripts/core/08-finance.js:430` |
| `curMvLast` | функція | `src/scripts/core/08-finance.js:438` |
| `curMvUndo` | функція | `src/scripts/core/08-finance.js:443` |
| `curName` | функція | `src/scripts/core/08-finance.js:459` |
| `curListSheet` | функція | `src/scripts/core/08-finance.js:460` |
| `curChangeFlow` | функція | `src/scripts/core/08-finance.js:464` |
| `curRelabelFlow` | функція | `src/scripts/core/08-finance.js:480` |
| `curUndoFlow` | функція | `src/scripts/core/08-finance.js:485` |
| `curPickSheet` | функція | `src/scripts/core/08-finance.js:490` |
| `FX_SYM2CODE` | обʼєкт | `src/scripts/core/08-finance.js:516` |
| `FX_DEF` | обʼєкт | `src/scripts/core/08-finance.js:517` |
| `FX_LAST_KEY` | значення | `src/scripts/core/08-finance.js:518` |
| `finCurCode` | функція | `src/scripts/core/08-finance.js:519` |
| `finUahRate` | функція | `src/scripts/core/08-finance.js:521` |
| `finLastRate` | функція | `src/scripts/core/08-finance.js:529` |
| `finRememberRate` | функція | `src/scripts/core/08-finance.js:535` |
| `finAskRate` | функція | `src/scripts/core/08-finance.js:541` |
| `finFx` | функція | `src/scripts/core/08-finance.js:552` |
| `finOpFx` | функція | `src/scripts/core/08-finance.js:559` |
| `ensureCards` | функція | `src/scripts/core/08-finance.js:567` |
| `migRaw` | функція | `src/scripts/core/08-finance.js:599` |
| `migRates` | функція | `src/scripts/core/08-finance.js:608` |
| `migCurByCard` | функція | `src/scripts/core/08-finance.js:613` |
| `walletSumUAH` | функція | `src/scripts/core/08-finance.js:620` |
| `WALLET_MIG_FLAG` | значення | `src/scripts/core/08-finance.js:640` |
| `migrateToWallet` | функція | `src/scripts/core/08-finance.js:645` |
| `recDayOf` | функція | `src/scripts/core/08-finance.js:683` |
| `recCur` | функція | `src/scripts/core/08-finance.js:685` |
| `recAutoPost` | функція | `src/scripts/core/08-finance.js:686` |
| `workCardId` | значення | `src/scripts/core/08-finance.js:711` |
| `workCard` | функція | `src/scripts/core/08-finance.js:712` |
| `_isExpAny` | функція | `src/scripts/core/08-finance.js:716` |
| `_isIncAny` | функція | `src/scripts/core/08-finance.js:718` |
| `_isRealExpense` | функція | `src/scripts/core/08-finance.js:719` |
| `_isRealIncome` | функція | `src/scripts/core/08-finance.js:720` |
| `monthAgg` | функція | `src/scripts/core/08-finance.js:722` |
| `finView` | значення | `src/scripts/core/08-finance.js:727` |
| `renderFinance` | функція | `src/scripts/core/08-finance.js:729` |
| `MON_UA` | функція | `src/scripts/core/08-finance.js:739` |
| `renderFinDash` | функція | `src/scripts/core/08-finance.js:744` |
| `bindFinDash` | функція | `src/scripts/core/08-finance.js:795` |
| `renderEnvScreen` | функція | `src/scripts/core/08-finance.js:825` |
| `addFinOp` | функція | `src/scripts/core/08-finance.js:871` |
| `addFinOpCard` | функція | `src/scripts/core/08-finance.js:877` |
| `newRecurring` | функція | `src/scripts/core/08-finance.js:888` |
| `newEnvelope` | функція | `src/scripts/core/08-finance.js:909` |
| `envOpenId` | значення | `src/scripts/core/08-finance.js:927` |
| `openEnvSheet` | функція | `src/scripts/core/08-finance.js:928` |
| `closeEnvSheet` | функція | `src/scripts/core/08-finance.js:933` |
| `finProjects` | масив | `src/scripts/core/08-finance.js:941` |
| `FINPROJKEY` | значення | `src/scripts/core/08-finance.js:942` |
| `saveFinProjects` | функція | `src/scripts/core/08-finance.js:943` |
| `renderEnvSheet` | функція | `src/scripts/core/08-finance.js:947` |

### `src/scripts/core/09-goals.js` — 34 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `goalsData` | обʼєкт | `src/scripts/core/09-goals.js:2` |
| `GKEY` | значення | `src/scripts/core/09-goals.js:4` |
| `saveGoals` | функція | `src/scripts/core/09-goals.js:5` |
| `AI_EP_KEY` | значення | `src/scripts/core/09-goals.js:9` |
| `AI_EP_DEFAULT` | значення | `src/scripts/core/09-goals.js:10` |
| `aiEndpoint` | функція | `src/scripts/core/09-goals.js:11` |
| `aiAuthOff` | значення | `src/scripts/core/09-goals.js:20` |
| `aiFetch` | функція | `src/scripts/core/09-goals.js:21` |
| `aiNetFetch` | функція | `src/scripts/core/09-goals.js:39` |
| `aiFetchOnce` | функція | `src/scripts/core/09-goals.js:42` |
| `aiEpAllowed` | функція | `src/scripts/core/09-goals.js:70` |
| `aiConfig` | функція | `src/scripts/core/09-goals.js:78` |
| `aiProxyUiOn` | функція | `src/scripts/core/09-goals.js:92` |
| `aiSheetClose` | функція | `src/scripts/core/09-goals.js:93` |
| `aiStartSheet` | функція | `src/scripts/core/09-goals.js:94` |
| `aiGenerate` | функція | `src/scripts/core/09-goals.js:139` |
| `aiLocalDraft` | функція | `src/scripts/core/09-goals.js:189` |
| `DOW_SHORT` | функція | `src/scripts/core/09-goals.js:241` |
| `aiPreview` | функція | `src/scripts/core/09-goals.js:242` |
| `aiDraftSentence` | функція | `src/scripts/core/09-goals.js:282` |
| `aiDraftMonths` | функція | `src/scripts/core/09-goals.js:286` |
| `aiDraftFolder` | функція | `src/scripts/core/09-goals.js:293` |
| `aiApplyDraft` | функція | `src/scripts/core/09-goals.js:294` |
| `renderGoals` | функція | `src/scripts/core/09-goals.js:342` |
| `dgDateStr` | функція | `src/scripts/core/09-goals.js:374` |
| `dgWeekDates` | функція | `src/scripts/core/09-goals.js:375` |
| `hmYm` | значення | `src/scripts/core/09-goals.js:381` |
| `hmStreak` | функція | `src/scripts/core/09-goals.js:382` |
| `hmHTML` | функція | `src/scripts/core/09-goals.js:389` |
| `dgListFor` | функція | `src/scripts/core/09-goals.js:413` |
| `dgSync` | функція | `src/scripts/core/09-goals.js:415` |
| `dayGoalsBlock` | функція | `src/scripts/core/09-goals.js:435` |
| `pickFolderForGoal` | функція | `src/scripts/core/09-goals.js:487` |
| `renderGoalsTab` | функція | `src/scripts/core/09-goals.js:531` |

### `src/scripts/core/10-planner.js` — 35 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `PL_COL` | обʼєкт | `src/scripts/core/10-planner.js:2` |
| `PL_RGB` | обʼєкт | `src/scripts/core/10-planner.js:3` |
| `PL_PRIO` | обʼєкт | `src/scripts/core/10-planner.js:4` |
| `plFocusState` | значення | `src/scripts/core/10-planner.js:6` |
| `plFocusToday` | функція | `src/scripts/core/10-planner.js:7` |
| `plData` | функція | `src/scripts/core/10-planner.js:9` |
| `plTodayStr` | функція | `src/scripts/core/10-planner.js:32` |
| `PL_REPEAT_KEY` | обʼєкт | `src/scripts/core/10-planner.js:34` |
| `PL_REPEAT_LABEL` | обʼєкт | `src/scripts/core/10-planner.js:35` |
| `plRecurMatchesDay` | функція | `src/scripts/core/10-planner.js:36` |
| `plMaterializeRecurring` | функція | `src/scripts/core/10-planner.js:50` |
| `plBlocksFor` | функція | `src/scripts/core/10-planner.js:65` |
| `plWho` | функція | `src/scripts/core/10-planner.js:71` |
| `plBusy` | функція | `src/scripts/core/10-planner.js:72` |
| `plPairMate` | функція | `src/scripts/core/10-planner.js:80` |
| `plUnpair` | функція | `src/scripts/core/10-planner.js:83` |
| `plNextDs` | функція | `src/scripts/core/10-planner.js:85` |
| `plFreeSlots` | функція | `src/scripts/core/10-planner.js:88` |
| `PL_MONTH_NAMES` | функція | `src/scripts/core/10-planner.js:106` |
| `plMonthWeeks` | функція | `src/scripts/core/10-planner.js:108` |
| `plHM` | функція | `src/scripts/core/10-planner.js:120` |
| `plHMtoDec` | функція | `src/scripts/core/10-planner.js:121` |
| `plDurLabel` | функція | `src/scripts/core/10-planner.js:122` |
| `PL_ICON_CORE` | обʼєкт | `src/scripts/core/10-planner.js:124` |
| `PL_ICONS` | обʼєкт | `src/scripts/core/10-planner.js:157` |
| `plIconStyle` | функція | `src/scripts/core/10-planner.js:165` |
| `plIco` | функція | `src/scripts/core/10-planner.js:167` |
| `goalPctP` | функція | `src/scripts/core/10-planner.js:176` |
| `renderPath` | функція | `src/scripts/core/10-planner.js:177` |
| `pathFlowHtml` | функція | `src/scripts/core/10-planner.js:202` |
| `brdRing` | функція | `src/scripts/core/10-planner.js:253` |
| `pathBridgeHtml` | функція | `src/scripts/core/10-planner.js:260` |
| `plRerender` | функція | `src/scripts/core/10-planner.js:288` |
| `plFmtMMSS` | функція | `src/scripts/core/10-planner.js:295` |
| `plStartFocus` | функція | `src/scripts/core/10-planner.js:296` |

### `src/scripts/core/11-ai-flow.js` — 114 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `aiChatMsgs` | масив | `src/scripts/core/11-ai-flow.js:3` |
| `aiView` | значення | `src/scripts/core/11-ai-flow.js:4` |
| `aiMem` | масив | `src/scripts/core/11-ai-flow.js:5` |
| `aiPrompts` | масив | `src/scripts/core/11-ai-flow.js:6` |
| `aiPromptsSave` | функція | `src/scripts/core/11-ai-flow.js:7` |
| `aiChatLoading` | значення | `src/scripts/core/11-ai-flow.js:20` |
| `aiSaveWait` | обʼєкт | `src/scripts/core/11-ai-flow.js:21` |
| `aiChatLoad` | функція | `src/scripts/core/11-ai-flow.js:22` |
| `aiChatLoadOnce` | функція | `src/scripts/core/11-ai-flow.js:27` |
| `AI_STORE_TXT` | значення | `src/scripts/core/11-ai-flow.js:68` |
| `aiStoreContent` | функція | `src/scripts/core/11-ai-flow.js:69` |
| `aiMsgSer` | функція | `src/scripts/core/11-ai-flow.js:78` |
| `aiChatLastStr` | значення | `src/scripts/core/11-ai-flow.js:85` |
| `aiSharedSig` | функція | `src/scripts/core/11-ai-flow.js:87` |
| `aiChatWriteGeneral` | функція | `src/scripts/core/11-ai-flow.js:89` |
| `aiChatSave` | функція | `src/scripts/core/11-ai-flow.js:97` |
| `AI_MENTOR_KEY` | значення | `src/scripts/core/11-ai-flow.js:141` |
| `AI_WALLET_FK` | значення | `src/scripts/core/11-ai-flow.js:142` |
| `aiMentors` | обʼєкт | `src/scripts/core/11-ai-flow.js:143` |
| `aiMentorFk` | значення | `src/scripts/core/11-ai-flow.js:144` |
| `aiMentorHold` | значення | `src/scripts/core/11-ai-flow.js:145` |
| `aiMentorDirty` | значення | `src/scripts/core/11-ai-flow.js:146` |
| `aiMentorSharedSig` | значення | `src/scripts/core/11-ai-flow.js:147` |
| `aiMentorForget` | обʼєкт | `src/scripts/core/11-ai-flow.js:148` |
| `aiMentorStr` | функція | `src/scripts/core/11-ai-flow.js:149` |
| `aiMentorClean` | функція | `src/scripts/core/11-ai-flow.js:151` |
| `aiMentorSer` | функція | `src/scripts/core/11-ai-flow.js:163` |
| `aiMentorLoad` | функція | `src/scripts/core/11-ai-flow.js:170` |
| `aiMentorLoadOnce` | функція | `src/scripts/core/11-ai-flow.js:175` |
| `aiMentorSave` | функція | `src/scripts/core/11-ai-flow.js:190` |
| `aiMentorEnter` | функція | `src/scripts/core/11-ai-flow.js:205` |
| `aiMentorExit` | функція | `src/scripts/core/11-ai-flow.js:224` |
| `aiMentorSetRole` | функція | `src/scripts/core/11-ai-flow.js:233` |
| `window.__mentorApplyRemote` | функція | `src/scripts/core/11-ai-flow.js:242` |
| `window.aiMentorEnter` | значення | `src/scripts/core/11-ai-flow.js:255` |
| `window.aiMentorSetRole` | значення | `src/scripts/core/11-ai-flow.js:256` |
| `AI_THREADS_KEY` | значення | `src/scripts/core/11-ai-flow.js:266` |
| `aiThreads` | обʼєкт | `src/scripts/core/11-ai-flow.js:267` |
| `aiThreadId` | значення | `src/scripts/core/11-ai-flow.js:268` |
| `aiThreadHold` | значення | `src/scripts/core/11-ai-flow.js:269` |
| `aiThreadDirty` | значення | `src/scripts/core/11-ai-flow.js:270` |
| `aiThreadDirtyId` | значення | `src/scripts/core/11-ai-flow.js:271` |
| `aiThreadUnread` | обʼєкт | `src/scripts/core/11-ai-flow.js:274` |
| `aiThreadSharedSig` | значення | `src/scripts/core/11-ai-flow.js:275` |
| `aiThreadForget` | обʼєкт | `src/scripts/core/11-ai-flow.js:276` |
| `aiThreadIdOk` | функція | `src/scripts/core/11-ai-flow.js:278` |
| `aiThreadClean` | функція | `src/scripts/core/11-ai-flow.js:279` |
| `aiThreadGrpClean` | функція | `src/scripts/core/11-ai-flow.js:293` |
| `aiOrdNorm` | функція | `src/scripts/core/11-ai-flow.js:295` |
| `aiThreadLinkClean` | функція | `src/scripts/core/11-ai-flow.js:297` |
| `aiThreadSer` | функція | `src/scripts/core/11-ai-flow.js:302` |
| `aiThreadsLoad` | функція | `src/scripts/core/11-ai-flow.js:317` |
| `aiThreadsLoadOnce` | функція | `src/scripts/core/11-ai-flow.js:322` |
| `aiThreadSave` | функція | `src/scripts/core/11-ai-flow.js:341` |
| `aiThreadAutoName` | функція | `src/scripts/core/11-ai-flow.js:361` |
| `aiThreadSig` | функція | `src/scripts/core/11-ai-flow.js:367` |
| `aiThreadEnter` | функція | `src/scripts/core/11-ai-flow.js:368` |
| `aiThreadExit` | функція | `src/scripts/core/11-ai-flow.js:383` |
| `aiThreadNew` | функція | `src/scripts/core/11-ai-flow.js:392` |
| `aiThreadContinue` | функція | `src/scripts/core/11-ai-flow.js:407` |
| `aiThreadLink` | функція | `src/scripts/core/11-ai-flow.js:415` |
| `aiThreadLinkInfo` | функція | `src/scripts/core/11-ai-flow.js:423` |
| `aiThreadLinkCtx` | функція | `src/scripts/core/11-ai-flow.js:436` |
| `aiThreadRename` | функція | `src/scripts/core/11-ai-flow.js:461` |
| `aiThreadLook` | функція | `src/scripts/core/11-ai-flow.js:467` |
| `aiThreadGroup` | функція | `src/scripts/core/11-ai-flow.js:477` |
| `aiThreadGroups` | функція | `src/scripts/core/11-ai-flow.js:483` |
| `aiThreadPinOrder` | функція | `src/scripts/core/11-ai-flow.js:488` |
| `aiThreadArchive` | функція | `src/scripts/core/11-ai-flow.js:504` |
| `aiThreadPin` | функція | `src/scripts/core/11-ai-flow.js:510` |
| `aiThreadDelete` | функція | `src/scripts/core/11-ai-flow.js:515` |
| `aiThreadList` | функція | `src/scripts/core/11-ai-flow.js:521` |
| `window.__threadsApplyRemote` | функція | `src/scripts/core/11-ai-flow.js:528` |
| `aiConvKey` | функція | `src/scripts/core/11-ai-flow.js:548` |
| `window.aiMentorOf` | функція | `src/scripts/core/11-ai-flow.js:549` |
| `window.aiMentorFolder` | функція | `src/scripts/core/11-ai-flow.js:550` |
| `window.aiMentorPeek` | функція | `src/scripts/core/11-ai-flow.js:552` |
| `aiMentorGoalLine` | функція | `src/scripts/core/11-ai-flow.js:557` |
| `aiMentorCtx` | функція | `src/scripts/core/11-ai-flow.js:574` |
| `aiWalletMentorCtx` | функція | `src/scripts/core/11-ai-flow.js:603` |
| `aiMentorLastWait` | значення | `src/scripts/core/11-ai-flow.js:617` |
| `window.aiMentorLast` | функція | `src/scripts/core/11-ai-flow.js:618` |
| `aiMentorDigest` | функція | `src/scripts/core/11-ai-flow.js:631` |
| `window.aiMentorDigest` | значення | `src/scripts/core/11-ai-flow.js:637` |
| `window.aiMentorCtx` | значення | `src/scripts/core/11-ai-flow.js:638` |
| `aiMemSave` | функція | `src/scripts/core/11-ai-flow.js:639` |
| `aiMemAdd` | функція | `src/scripts/core/11-ai-flow.js:646` |
| `aiMoodCalc` | функція | `src/scripts/core/11-ai-flow.js:658` |
| `aiMood` | функція | `src/scripts/core/11-ai-flow.js:672` |
| `AI_CORE_SYS` | значення | `src/scripts/core/11-ai-flow.js:683` |
| `aiQuoteData` | функція | `src/scripts/core/11-ai-flow.js:712` |
| `AI_PAGES_SYS` | значення | `src/scripts/core/11-ai-flow.js:719` |
| `AI_FLOWOPS_SYS` | значення | `src/scripts/core/11-ai-flow.js:728` |
| `AI_CHAT_SYS` | значення | `src/scripts/core/11-ai-flow.js:739` |
| `aiHttpError` | функція | `src/scripts/core/11-ai-flow.js:744` |
| `aiStreamError` | функція | `src/scripts/core/11-ai-flow.js:758` |
| `aiNetDown` | функція | `src/scripts/core/11-ai-flow.js:769` |
| `aiHumanError` | функція | `src/scripts/core/11-ai-flow.js:773` |
| `aiLangDirective` | функція | `src/scripts/core/11-ai-flow.js:783` |
| `AI_MAX_TOKENS` | значення | `src/scripts/core/11-ai-flow.js:793` |
| `AI_IDLE_MS` | значення | `src/scripts/core/11-ai-flow.js:794` |
| `AI_NOSTREAM_MS` | значення | `src/scripts/core/11-ai-flow.js:799` |
| `AI_CUT_NOTE` | значення | `src/scripts/core/11-ai-flow.js:800` |
| `AI_REFUSAL_NOTE` | значення | `src/scripts/core/11-ai-flow.js:801` |
| `AI_BROKEN_NOTE` | значення | `src/scripts/core/11-ai-flow.js:802` |
| `aiLastStop` | значення | `src/scripts/core/11-ai-flow.js:803` |
| `aiGuards` | обʼєкт | `src/scripts/core/11-ai-flow.js:806` |
| `aiStopError` | функція | `src/scripts/core/11-ai-flow.js:807` |
| `aiGuardErr` | функція | `src/scripts/core/11-ai-flow.js:808` |
| `aiUserStop` | функція | `src/scripts/core/11-ai-flow.js:809` |
| `window.aiUserStop` | значення | `src/scripts/core/11-ai-flow.js:810` |
| `aiTimeoutError` | функція | `src/scripts/core/11-ai-flow.js:811` |
| `aiIdleGuard` | функція | `src/scripts/core/11-ai-flow.js:820` |
| `aiCall` | функція | `src/scripts/core/11-ai-flow.js:843` |

### `src/scripts/core/12-ai-agent.js` — 140 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `AI_AGENT_KEY` | значення | `src/scripts/core/12-ai-agent.js:6` |
| `aiAgentOn` | функція | `src/scripts/core/12-ai-agent.js:7` |
| `AI_MODELS` | обʼєкт | `src/scripts/core/12-ai-agent.js:15` |
| `AI_PRICES` | обʼєкт | `src/scripts/core/12-ai-agent.js:22` |
| `aiAgentStatus` | значення | `src/scripts/core/12-ai-agent.js:32` |
| `aiAgentSetStatus` | функція | `src/scripts/core/12-ai-agent.js:33` |
| `aiDevOwner` | функція | `src/scripts/core/12-ai-agent.js:49` |
| `aiDevOn` | функція | `src/scripts/core/12-ai-agent.js:55` |
| `aiDevToolsOn` | функція | `src/scripts/core/12-ai-agent.js:63` |
| `AI_DEV_DENY` | значення | `src/scripts/core/12-ai-agent.js:64` |
| `aiDevToggleSheet` | функція | `src/scripts/core/12-ai-agent.js:65` |
| `devContentTranslateToggleSheet` | функція | `src/scripts/core/12-ai-agent.js:85` |
| `window.devContentTranslateToggleSheet` | значення | `src/scripts/core/12-ai-agent.js:102` |
| `AI_DEV_SYS` | значення | `src/scripts/core/12-ai-agent.js:103` |
| `AI_DEV_EVAL_HINT` | значення | `src/scripts/core/12-ai-agent.js:111` |
| `aiDevSys` | функція | `src/scripts/core/12-ai-agent.js:112` |
| `aiDevCtx` | функція | `src/scripts/core/12-ai-agent.js:113` |
| `DEV_FEATURES` | масив | `src/scripts/core/12-ai-agent.js:126` |
| `aiDevHelpText` | функція | `src/scripts/core/12-ai-agent.js:137` |
| `aiDevConfirm` | функція | `src/scripts/core/12-ai-agent.js:144` |
| `devSnapshot` | функція | `src/scripts/core/12-ai-agent.js:164` |
| `DEV_TOOLS` | масив | `src/scripts/core/12-ai-agent.js:170` |
| `DEV_HIDDEN_KEY` | значення | `src/scripts/core/12-ai-agent.js:197` |
| `devMaskMail` | функція | `src/scripts/core/12-ai-agent.js:198` |
| `devToolStorage` | функція | `src/scripts/core/12-ai-agent.js:199` |
| `devToolErrors` | функція | `src/scripts/core/12-ai-agent.js:246` |
| `devToolCost` | функція | `src/scripts/core/12-ai-agent.js:251` |
| `devToolSelftest` | функція | `src/scripts/core/12-ai-agent.js:269` |
| `devToolData` | функція | `src/scripts/core/12-ai-agent.js:299` |
| `devToolEval` | функція | `src/scripts/core/12-ai-agent.js:320` |
| `aiPageAsk` | функція | `src/scripts/core/12-ai-agent.js:337` |
| `aiMorningMaybe` | функція | `src/scripts/core/12-ai-agent.js:346` |
| `aiWeeklyMaybe` | функція | `src/scripts/core/12-ai-agent.js:362` |
| `aiAgentStatusFor` | функція | `src/scripts/core/12-ai-agent.js:378` |
| `aiTrace` | значення | `src/scripts/core/12-ai-agent.js:410` |
| `aiPlz` | функція | `src/scripts/core/12-ai-agent.js:411` |
| `AI_TRACE_READ` | обʼєкт | `src/scripts/core/12-ai-agent.js:415` |
| `aiTraceReadMeta` | функція | `src/scripts/core/12-ai-agent.js:423` |
| `aiTraceStart` | функція | `src/scripts/core/12-ai-agent.js:441` |
| `aiTraceStep` | функція | `src/scripts/core/12-ai-agent.js:442` |
| `aiTraceEnd` | функція | `src/scripts/core/12-ai-agent.js:459` |
| `aiTraceRepaint` | функція | `src/scripts/core/12-ai-agent.js:466` |
| `aiTraceFinish` | функція | `src/scripts/core/12-ai-agent.js:472` |
| `FB_BLOCK` | обʼєкт | `src/scripts/core/12-ai-agent.js:484` |
| `aiFbDesc` | функція | `src/scripts/core/12-ai-agent.js:492` |
| `FLOW_TOOLS` | масив | `src/scripts/core/12-ai-agent.js:502` |
| `AI_AGENT_ADDON` | значення | `src/scripts/core/12-ai-agent.js:689` |
| `flowToolExec` | функція | `src/scripts/core/12-ai-agent.js:713` |
| `aiMissionLine` | функція | `src/scripts/core/12-ai-agent.js:747` |
| `aiJournalRead` | функція | `src/scripts/core/12-ai-agent.js:774` |
| `flowToolRead` | функція | `src/scripts/core/12-ai-agent.js:802` |
| `aiRemindWhen` | функція | `src/scripts/core/12-ai-agent.js:909` |
| `flowToolPlanner` | функція | `src/scripts/core/12-ai-agent.js:916` |
| `flowToolGoals` | функція | `src/scripts/core/12-ai-agent.js:1057` |
| `aiPlanDateValid` | функція | `src/scripts/core/12-ai-agent.js:1189` |
| `flowToolFolderPlan` | функція | `src/scripts/core/12-ai-agent.js:1192` |
| `FB_MAXSUB` | значення | `src/scripts/core/12-ai-agent.js:1241` |
| `FB_TEXT` | обʼєкт | `src/scripts/core/12-ai-agent.js:1242` |
| `FB_KIDS_IN` | обʼєкт | `src/scripts/core/12-ai-agent.js:1243` |
| `fbNorm` | функція | `src/scripts/core/12-ai-agent.js:1244` |
| `aiFbBlocks` | функція | `src/scripts/core/12-ai-agent.js:1245` |
| `aiFbDetail` | функція | `src/scripts/core/12-ai-agent.js:1263` |
| `flowToolFolderBuild` | функція | `src/scripts/core/12-ai-agent.js:1271` |
| `FE_OPS` | обʼєкт | `src/scripts/core/12-ai-agent.js:1388` |
| `aiTabFind` | функція | `src/scripts/core/12-ai-agent.js:1392` |
| `feUndo` | обʼєкт | `src/scripts/core/12-ai-agent.js:1401` |
| `aiCoreLogged` | функція | `src/scripts/core/12-ai-agent.js:1404` |
| `window.aiJournalAdd` | функція | `src/scripts/core/12-ai-agent.js:1419` |
| `aiCoreSaid` | функція | `src/scripts/core/12-ai-agent.js:1429` |
| `feOne` | функція | `src/scripts/core/12-ai-agent.js:1430` |
| `feName` | функція | `src/scripts/core/12-ai-agent.js:1431` |
| `feFolder` | функція | `src/scripts/core/12-ai-agent.js:1433` |
| `feFlat` | функція | `src/scripts/core/12-ai-agent.js:1444` |
| `feTxt` | функція | `src/scripts/core/12-ai-agent.js:1449` |
| `feBlock` | функція | `src/scripts/core/12-ai-agent.js:1451` |
| `feRead` | функція | `src/scripts/core/12-ai-agent.js:1459` |
| `flowToolFolderEdit` | функція | `src/scripts/core/12-ai-agent.js:1478` |
| `aiFolderDocReady` | функція | `src/scripts/core/12-ai-agent.js:1580` |
| `aiFolderDocText` | функція | `src/scripts/core/12-ai-agent.js:1583` |
| `aiFolderDocRows` | функція | `src/scripts/core/12-ai-agent.js:1593` |
| `flowToolFolderTasks` | функція | `src/scripts/core/12-ai-agent.js:1624` |
| `aiToolConfirm` | функція | `src/scripts/core/12-ai-agent.js:1692` |
| `flowToolYearPlan` | функція | `src/scripts/core/12-ai-agent.js:1715` |
| `aiFinConfirm` | функція | `src/scripts/core/12-ai-agent.js:1738` |
| `flowToolOpDelete` | функція | `src/scripts/core/12-ai-agent.js:1745` |
| `flowToolOpEdit` | функція | `src/scripts/core/12-ai-agent.js:1762` |
| `aiUndoFinEdit` | функція | `src/scripts/core/12-ai-agent.js:1831` |
| `flowFinLast` | значення | `src/scripts/core/12-ai-agent.js:1849` |
| `flowFinTake` | функція | `src/scripts/core/12-ai-agent.js:1850` |
| `window.flowFinTake` | значення | `src/scripts/core/12-ai-agent.js:1851` |
| `flowToolFinance` | функція | `src/scripts/core/12-ai-agent.js:1852` |
| `flowToolDiary` | функція | `src/scripts/core/12-ai-agent.js:2013` |
| `flowToolPatterns` | функція | `src/scripts/core/12-ai-agent.js:2065` |
| `flowToolMemory` | функція | `src/scripts/core/12-ai-agent.js:2086` |
| `aiMemGate` | функція | `src/scripts/core/12-ai-agent.js:2112` |
| `flowToolFolders` | функція | `src/scripts/core/12-ai-agent.js:2121` |
| `AI_MAIN_RE` | значення | `src/scripts/core/12-ai-agent.js:2196` |
| `aiPickModel` | функція | `src/scripts/core/12-ai-agent.js:2197` |
| `aiCacheMin` | функція | `src/scripts/core/12-ai-agent.js:2204` |
| `aiTokEst` | функція | `src/scripts/core/12-ai-agent.js:2209` |
| `aiCacheTail` | функція | `src/scripts/core/12-ai-agent.js:2214` |
| `aiUsageAdd` | функція | `src/scripts/core/12-ai-agent.js:2225` |
| `aiUsageFromReply` | функція | `src/scripts/core/12-ai-agent.js:2243` |
| `aiCallRaw` | функція | `src/scripts/core/12-ai-agent.js:2249` |
| `aiToolIsWrite` | функція | `src/scripts/core/12-ai-agent.js:2325` |
| `AI_WRITE_LIMIT` | значення | `src/scripts/core/12-ai-agent.js:2338` |
| `aiTurnWrites` | значення | `src/scripts/core/12-ai-agent.js:2339` |
| `aiTurnDone` | масив | `src/scripts/core/12-ai-agent.js:2340` |
| `aiTurnNav` | значення | `src/scripts/core/12-ai-agent.js:2341` |
| `aiTurnShows` | масив | `src/scripts/core/12-ai-agent.js:2342` |
| `flowToolOpen` | функція | `src/scripts/core/12-ai-agent.js:2346` |
| `flowToolShow` | функція | `src/scripts/core/12-ai-agent.js:2368` |
| `aiDoneLine` | функція | `src/scripts/core/12-ai-agent.js:2387` |
| `aiToolWriteCost` | функція | `src/scripts/core/12-ai-agent.js:2410` |
| `AI_TOOL_OUT_MAX` | обʼєкт | `src/scripts/core/12-ai-agent.js:2420` |
| `aiToolOut` | функція | `src/scripts/core/12-ai-agent.js:2421` |
| `aiAgentTurn` | функція | `src/scripts/core/12-ai-agent.js:2426` |
| `aiFinMonthNet` | функція | `src/scripts/core/12-ai-agent.js:2508` |
| `aiFinCtx` | функція | `src/scripts/core/12-ai-agent.js:2516` |
| `aiCtx` | функція | `src/scripts/core/12-ai-agent.js:2536` |
| `aiFindGoal` | функція | `src/scripts/core/12-ai-agent.js:2580` |
| `aiParseBlocks` | функція | `src/scripts/core/12-ai-agent.js:2584` |
| `aiOpsCount` | функція | `src/scripts/core/12-ai-agent.js:2615` |
| `aiStreamText` | функція | `src/scripts/core/12-ai-agent.js:2620` |
| `aiOpDs` | функція | `src/scripts/core/12-ai-agent.js:2630` |
| `aiOpMatches` | функція | `src/scripts/core/12-ai-agent.js:2631` |
| `aiOpBlock` | функція | `src/scripts/core/12-ai-agent.js:2641` |
| `aiFindBlockByT` | функція | `src/scripts/core/12-ai-agent.js:2642` |
| `aiOpWarn` | функція | `src/scripts/core/12-ai-agent.js:2644` |
| `aiResolveOps` | функція | `src/scripts/core/12-ai-agent.js:2656` |
| `aiMissText` | функція | `src/scripts/core/12-ai-agent.js:2670` |
| `aiOpRow` | функція | `src/scripts/core/12-ai-agent.js:2677` |
| `aiGateOps` | функція | `src/scripts/core/12-ai-agent.js:2684` |
| `aiFindFolderKey` | функція | `src/scripts/core/12-ai-agent.js:2704` |
| `aiBuildPageBlock` | функція | `src/scripts/core/12-ai-agent.js:2712` |
| `aiApplyPages` | функція | `src/scripts/core/12-ai-agent.js:2730` |
| `aiApplyActions` | функція | `src/scripts/core/12-ai-agent.js:2753` |
| `aiCommit` | функція | `src/scripts/core/12-ai-agent.js:2843` |
| `aiUndoGoalDone` | функція | `src/scripts/core/12-ai-agent.js:2860` |
| `aiUndo` | функція | `src/scripts/core/12-ai-agent.js:2871` |

### `src/scripts/core/13-pets.js` — 28 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `FLOW_PETS` | обʼєкт | `src/scripts/core/13-pets.js:2` |
| `PETS_LEGACY_HIDDEN` | значення | `src/scripts/core/13-pets.js:55` |
| `PETS_HEROES_HIDDEN` | значення | `src/scripts/core/13-pets.js:56` |
| `petT` | функція | `src/scripts/core/13-pets.js:58` |
| `window.petT` | значення | `src/scripts/core/13-pets.js:59` |
| `petShown` | функція | `src/scripts/core/13-pets.js:60` |
| `petCur` | функція | `src/scripts/core/13-pets.js:61` |
| `AI_NAME_MAX` | значення | `src/scripts/core/13-pets.js:72` |
| `aiNameClean` | функція | `src/scripts/core/13-pets.js:73` |
| `aiNameOwn` | функція | `src/scripts/core/13-pets.js:74` |
| `aiName` | функція | `src/scripts/core/13-pets.js:78` |
| `window.aiName` | значення | `src/scripts/core/13-pets.js:79` |
| `aiNameRefresh` | функція | `src/scripts/core/13-pets.js:81` |
| `window.aiNameRefresh` | значення | `src/scripts/core/13-pets.js:85` |
| `aiInputPh` | функція | `src/scripts/core/13-pets.js:87` |
| `window.aiInputPh` | значення | `src/scripts/core/13-pets.js:88` |
| `aiNameSet` | функція | `src/scripts/core/13-pets.js:89` |
| `petPersona` | функція | `src/scripts/core/13-pets.js:92` |
| `petSVG` | функція | `src/scripts/core/13-pets.js:93` |
| `petPickerSheet` | функція | `src/scripts/core/13-pets.js:135` |
| `petSleeping` | функція | `src/scripts/core/13-pets.js:211` |
| `petSleepSet` | функція | `src/scripts/core/13-pets.js:212` |
| `window.petWake` | функція | `src/scripts/core/13-pets.js:213` |
| `fcPos` | функція | `src/scripts/core/13-pets.js:214` |
| `fcClamp` | функція | `src/scripts/core/13-pets.js:215` |
| `fcApplyPos` | функція | `src/scripts/core/13-pets.js:220` |
| `fcBindDrag` | функція | `src/scripts/core/13-pets.js:226` |
| `fcBurst` | функція | `src/scripts/core/13-pets.js:264` |

### `src/scripts/core/14-react.js` — 42 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `frMode` | функція | `src/scripts/core/14-react.js:3` |
| `frModeSet` | функція | `src/scripts/core/14-react.js:4` |
| `frSayOn` | функція | `src/scripts/core/14-react.js:5` |
| `frSaySet` | функція | `src/scripts/core/14-react.js:6` |
| `FR_PRESETS` | обʼєкт | `src/scripts/core/14-react.js:10` |
| `__frLast` | значення | `src/scripts/core/14-react.js:21` |
| `flowReactAt` | функція | `src/scripts/core/14-react.js:22` |
| `flowReact` | функція | `src/scripts/core/14-react.js:47` |
| `__frSayT` | значення | `src/scripts/core/14-react.js:83` |
| `flowSay` | функція | `src/scripts/core/14-react.js:84` |
| `window.flowReact` | значення | `src/scripts/core/14-react.js:94` |
| `FC_EMO` | обʼєкт | `src/scripts/core/14-react.js:95` |
| `fcEmote` | функція | `src/scripts/core/14-react.js:96` |
| `fcLifeTimer` | значення | `src/scripts/core/14-react.js:107` |
| `fcLifeStart` | функція | `src/scripts/core/14-react.js:108` |
| `petSVGSleep` | функція | `src/scripts/core/14-react.js:119` |
| `AI_HAM_ACTS` | масив | `src/scripts/core/14-react.js:128` |
| `aiHamAct` | функція | `src/scripts/core/14-react.js:136` |
| `aiHamNextAct` | функція | `src/scripts/core/14-react.js:140` |
| `aiHamCoreHTML` | функція | `src/scripts/core/14-react.js:146` |
| `aiHamSceneHTML` | функція | `src/scripts/core/14-react.js:158` |
| `aiHamRotT` | значення | `src/scripts/core/14-react.js:167` |
| `aiHamRotStart` | функція | `src/scripts/core/14-react.js:168` |
| `aiHamWakeFrom` | функція | `src/scripts/core/14-react.js:178` |
| `aiHamBind` | функція | `src/scripts/core/14-react.js:185` |
| `aiWakeInChat` | функція | `src/scripts/core/14-react.js:191` |
| `petSleepNow` | функція | `src/scripts/core/14-react.js:205` |
| `window.petSleepNow` | значення | `src/scripts/core/14-react.js:217` |
| `fcWakeNow` | функція | `src/scripts/core/14-react.js:218` |
| `window.petWake` | значення | `src/scripts/core/14-react.js:228` |
| `fcSayPick` | функція | `src/scripts/core/14-react.js:231` |
| `fcSayTimer` | значення | `src/scripts/core/14-react.js:244` |
| `fcSayHide` | функція | `src/scripts/core/14-react.js:245` |
| `fcSayShow` | функція | `src/scripts/core/14-react.js:246` |
| `fcSayStart` | функція | `src/scripts/core/14-react.js:278` |
| `flowCapRender` | функція | `src/scripts/core/14-react.js:283` |
| `fcCheckOverlap` | функція | `src/scripts/core/14-react.js:314` |
| `window.fcCheckOverlap` | значення | `src/scripts/core/14-react.js:315` |
| `petHidden` | функція | `src/scripts/core/14-react.js:317` |
| `petHiddenSet` | функція | `src/scripts/core/14-react.js:318` |
| `t` | значення | `src/scripts/core/14-react.js:323` |
| `sched` | функція | `src/scripts/core/14-react.js:324` |

### `src/scripts/core/14a-voice.js` — 11 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `SR` | значення | `src/scripts/core/14a-voice.js:19` |
| `IS_DESKTOP` | значення | `src/scripts/core/14a-voice.js:20` |
| `LIVE_OK` | значення | `src/scripts/core/14a-voice.js:21` |
| `PAR_KEY` | значення | `src/scripts/core/14a-voice.js:23` |
| `vLang` | функція | `src/scripts/core/14a-voice.js:25` |
| `vLS` | функція | `src/scripts/core/14a-voice.js:26` |
| `denyMsg` | функція | `src/scripts/core/14a-voice.js:27` |
| `cur` | значення | `src/scripts/core/14a-voice.js:29` |
| `dictate` | функція | `src/scripts/core/14a-voice.js:31` |
| `capsule` | функція | `src/scripts/core/14a-voice.js:198` |
| `window.Voice` | обʼєкт | `src/scripts/core/14a-voice.js:231` |

### `src/scripts/core/15-flow-spot.js` — 188 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `spotRec` | значення | `src/scripts/core/15-flow-spot.js:2` |
| `spotCtx` | функція | `src/scripts/core/15-flow-spot.js:3` |
| `spotChips` | функція | `src/scripts/core/15-flow-spot.js:16` |
| `flowSpotEl` | функція | `src/scripts/core/15-flow-spot.js:24` |
| `spotCtxLine` | функція | `src/scripts/core/15-flow-spot.js:59` |
| `spotOpenFull` | функція | `src/scripts/core/15-flow-spot.js:71` |
| `flowSpotToggle` | функція | `src/scripts/core/15-flow-spot.js:96` |
| `flowSpotOpen` | функція | `src/scripts/core/15-flow-spot.js:97` |
| `flowSpotClose` | функція | `src/scripts/core/15-flow-spot.js:113` |
| `spotRender` | функція | `src/scripts/core/15-flow-spot.js:118` |
| `AI_UI_SPOT` | обʼєкт | `src/scripts/core/15-flow-spot.js:138` |
| `flowSpotSend` | функція | `src/scripts/core/15-flow-spot.js:157` |
| `spotMicToggle` | функція | `src/scripts/core/15-flow-spot.js:163` |
| `window.flowCapRender` | значення | `src/scripts/core/15-flow-spot.js:192` |
| `window.flowSpotOpen` | значення | `src/scripts/core/15-flow-spot.js:193` |
| `aiChatSheet` | функція | `src/scripts/core/15-flow-spot.js:196` |
| `aiClose` | функція | `src/scripts/core/15-flow-spot.js:238` |
| `AIW_MODES` | масив | `src/scripts/core/15-flow-spot.js:260` |
| `AIW_SVG` | функція | `src/scripts/core/15-flow-spot.js:261` |
| `AIW_BTNS` | масив | `src/scripts/core/15-flow-spot.js:262` |
| `aiWinMode` | значення | `src/scripts/core/15-flow-spot.js:268` |
| `aiWide` | функція | `src/scripts/core/15-flow-spot.js:272` |
| `aiNavHd` | функція | `src/scripts/core/15-flow-spot.js:274` |
| `aiColEff` | функція | `src/scripts/core/15-flow-spot.js:275` |
| `aiWinApply` | функція | `src/scripts/core/15-flow-spot.js:276` |
| `aiWinSet` | функція | `src/scripts/core/15-flow-spot.js:291` |
| `aiLeaveForSection` | функція | `src/scripts/core/15-flow-spot.js:299` |
| `aiBackPillOff` | функція | `src/scripts/core/15-flow-spot.js:306` |
| `aiBackPill` | функція | `src/scripts/core/15-flow-spot.js:307` |
| `aiNavRun` | функція | `src/scripts/core/15-flow-spot.js:315` |
| `aiNavGo` | функція | `src/scripts/core/15-flow-spot.js:316` |
| `aiWinMinimize` | функція | `src/scripts/core/15-flow-spot.js:336` |
| `aiDotShow` | функція | `src/scripts/core/15-flow-spot.js:337` |
| `aiDotPlace` | функція | `src/scripts/core/15-flow-spot.js:350` |
| `aiColCycle` | функція | `src/scripts/core/15-flow-spot.js:359` |
| `aiWinGripBind` | функція | `src/scripts/core/15-flow-spot.js:366` |
| `AIWD_NAMES` | обʼєкт | `src/scripts/core/15-flow-spot.js:385` |
| `aiWdOn` | значення | `src/scripts/core/15-flow-spot.js:386` |
| `aiWdSave` | функція | `src/scripts/core/15-flow-spot.js:388` |
| `aiWdFull` | функція | `src/scripts/core/15-flow-spot.js:389` |
| `aiWdPaneOK` | функція | `src/scripts/core/15-flow-spot.js:390` |
| `aiWidgetHTML` | функція | `src/scripts/core/15-flow-spot.js:391` |
| `aiWdList` | функція | `src/scripts/core/15-flow-spot.js:402` |
| `aiWdOpenNow` | функція | `src/scripts/core/15-flow-spot.js:410` |
| `aiWdName` | функція | `src/scripts/core/15-flow-spot.js:411` |
| `aiWdRender` | функція | `src/scripts/core/15-flow-spot.js:416` |
| `aiWdSync` | функція | `src/scripts/core/15-flow-spot.js:436` |
| `AI_SHOW_SHELF` | обʼєкт | `src/scripts/core/15-flow-spot.js:445` |
| `aiShowChipsHTML` | функція | `src/scripts/core/15-flow-spot.js:446` |
| `aiWdFreshT` | значення | `src/scripts/core/15-flow-spot.js:457` |
| `aiChatsFocusSearch` | функція | `src/scripts/core/15-flow-spot.js:491` |
| `aiIsPhone` | функція | `src/scripts/core/15-flow-spot.js:500` |
| `aiDiaryOpen` | функція | `src/scripts/core/15-flow-spot.js:502` |
| `aiChatsQ` | значення | `src/scripts/core/15-flow-spot.js:511` |
| `aiChatsGrpClosed` | обʼєкт | `src/scripts/core/15-flow-spot.js:512` |
| `aiChatsFoldOpen` | обʼєкт | `src/scripts/core/15-flow-spot.js:513` |
| `aiConvTitle` | функція | `src/scripts/core/15-flow-spot.js:514` |
| `aiChatsToggle` | функція | `src/scripts/core/15-flow-spot.js:519` |
| `aiNavFromList` | функція | `src/scripts/core/15-flow-spot.js:526` |
| `aiChatsOpen` | функція | `src/scripts/core/15-flow-spot.js:533` |
| `aiChatsAfterSwitch` | функція | `src/scripts/core/15-flow-spot.js:544` |
| `aiChatsContinue` | функція | `src/scripts/core/15-flow-spot.js:552` |
| `aiChatsNew` | функція | `src/scripts/core/15-flow-spot.js:564` |
| `aiChatsRow` | функція | `src/scripts/core/15-flow-spot.js:570` |
| `aiChatsAgo` | функція | `src/scripts/core/15-flow-spot.js:576` |
| `AIC_IC` | обʼєкт | `src/scripts/core/15-flow-spot.js:580` |
| `aiChatsIc` | функція | `src/scripts/core/15-flow-spot.js:588` |
| `aiChatsSnip` | функція | `src/scripts/core/15-flow-spot.js:594` |
| `aiChatsMark` | функція | `src/scripts/core/15-flow-spot.js:600` |
| `aiChatsRender` | функція | `src/scripts/core/15-flow-spot.js:615` |
| `window.aiChatsRender` | значення | `src/scripts/core/15-flow-spot.js:709` |
| `aiChatsDragBind` | функція | `src/scripts/core/15-flow-spot.js:711` |
| `aiChatsLinkSheet` | функція | `src/scripts/core/15-flow-spot.js:734` |
| `aiChatsGroupSheet` | функція | `src/scripts/core/15-flow-spot.js:754` |
| `AIC_COLORS_V` | масив | `src/scripts/core/15-flow-spot.js:762` |
| `aicColors` | функція | `src/scripts/core/15-flow-spot.js:763` |
| `aiChatsMenu` | функція | `src/scripts/core/15-flow-spot.js:764` |
| `aiDayPct` | функція | `src/scripts/core/15-flow-spot.js:783` |
| `aiVoiceOn` | значення | `src/scripts/core/15-flow-spot.js:790` |
| `aiSpeakStop` | функція | `src/scripts/core/15-flow-spot.js:794` |
| `aiSpeak` | функція | `src/scripts/core/15-flow-spot.js:795` |
| `aiVoiceToggle` | функція | `src/scripts/core/15-flow-spot.js:848` |
| `aiRenderHead` | функція | `src/scripts/core/15-flow-spot.js:855` |
| `aiClearAsk` | функція | `src/scripts/core/15-flow-spot.js:915` |
| `aiMoreSheet` | функція | `src/scripts/core/15-flow-spot.js:920` |
| `aiMemSheet` | функція | `src/scripts/core/15-flow-spot.js:975` |
| `aiRenderViews` | функція | `src/scripts/core/15-flow-spot.js:1006` |
| `aiTurnTs` | значення | `src/scripts/core/15-flow-spot.js:1015` |
| `aiLogHTML` | функція | `src/scripts/core/15-flow-spot.js:1016` |
| `aiTlHTML` | функція | `src/scripts/core/15-flow-spot.js:1029` |
| `aiActsHTML` | функція | `src/scripts/core/15-flow-spot.js:1052` |
| `aiTraceLiveHTML` | функція | `src/scripts/core/15-flow-spot.js:1092` |
| `AI_EMO_ICO` | обʼєкт | `src/scripts/core/15-flow-spot.js:1099` |
| `aiTraceRowHTML` | функція | `src/scripts/core/15-flow-spot.js:1107` |
| `AI_SHELF_GO` | обʼєкт | `src/scripts/core/15-flow-spot.js:1114` |
| `aiShelfMainGoal` | функція | `src/scripts/core/15-flow-spot.js:1115` |
| `aiShelfCardData` | функція | `src/scripts/core/15-flow-spot.js:1123` |
| `aiShelfCardsHTML` | функція | `src/scripts/core/15-flow-spot.js:1142` |
| `aiWireBody` | функція | `src/scripts/core/15-flow-spot.js:1153` |
| `aiNoteChunks` | функція | `src/scripts/core/15-flow-spot.js:1187` |
| `aiToFolderPick` | функція | `src/scripts/core/15-flow-spot.js:1198` |
| `AI_SAVE_MIN` | значення | `src/scripts/core/15-flow-spot.js:1213` |
| `aiSaved` | обʼєкт | `src/scripts/core/15-flow-spot.js:1214` |
| `aiSaveKeys` | функція | `src/scripts/core/15-flow-spot.js:1215` |
| `aiNameNorm` | функція | `src/scripts/core/15-flow-spot.js:1216` |
| `aiFolderGuess` | функція | `src/scripts/core/15-flow-spot.js:1217` |
| `aiSaveRowHTML` | функція | `src/scripts/core/15-flow-spot.js:1231` |
| `aiRenderKeepScroll` | функція | `src/scripts/core/15-flow-spot.js:1240` |
| `aiSaveTo` | функція | `src/scripts/core/15-flow-spot.js:1245` |
| `aiUnsave` | функція | `src/scripts/core/15-flow-spot.js:1265` |
| `AI_TPL` | масив | `src/scripts/core/15-flow-spot.js:1272` |
| `aiTplHTML` | функція | `src/scripts/core/15-flow-spot.js:1277` |
| `aiTplStart` | функція | `src/scripts/core/15-flow-spot.js:1281` |
| `aiErrRetry` | функція | `src/scripts/core/15-flow-spot.js:1293` |
| `aiChipsHTML` | функція | `src/scripts/core/15-flow-spot.js:1301` |
| `AI_SVG` | обʼєкт | `src/scripts/core/15-flow-spot.js:1307` |
| `AI_ICO` | обʼєкт | `src/scripts/core/15-flow-spot.js:1315` |
| `aiIco` | функція | `src/scripts/core/15-flow-spot.js:1339` |
| `aiMD` | функція | `src/scripts/core/15-flow-spot.js:1348` |
| `aiBusyHTML` | функція | `src/scripts/core/15-flow-spot.js:1365` |
| `aiSlashHide` | функція | `src/scripts/core/15-flow-spot.js:1376` |
| `aiSlashShow` | функція | `src/scripts/core/15-flow-spot.js:1377` |
| `aiAttachRender` | функція | `src/scripts/core/15-flow-spot.js:1392` |
| `aiImgShrink` | функція | `src/scripts/core/15-flow-spot.js:1404` |
| `aiFileB64` | функція | `src/scripts/core/15-flow-spot.js:1421` |
| `aiPickFile` | функція | `src/scripts/core/15-flow-spot.js:1429` |
| `aiPlusSheet` | функція | `src/scripts/core/15-flow-spot.js:1455` |
| `aiPromptsSheet` | функція | `src/scripts/core/15-flow-spot.js:1476` |
| `aiPromptEdit` | функція | `src/scripts/core/15-flow-spot.js:1495` |
| `aiEnvKpi` | функція | `src/scripts/core/15-flow-spot.js:1512` |
| `aiPlanCardHTML` | функція | `src/scripts/core/15-flow-spot.js:1520` |
| `aiActionReview` | значення | `src/scripts/core/15-flow-spot.js:1546` |
| `aiMountActionCard` | функція | `src/scripts/core/15-flow-spot.js:1547` |
| `aiReviewActions` | функція | `src/scripts/core/15-flow-spot.js:1557` |
| `aiShowActionReceipt` | функція | `src/scripts/core/15-flow-spot.js:1625` |
| `aiRenderBody` | функція | `src/scripts/core/15-flow-spot.js:1638` |
| `AI_SKILLS` | обʼєкт | `src/scripts/core/15-flow-spot.js:1727` |
| `aiSkillFor` | функція | `src/scripts/core/15-flow-spot.js:1739` |
| `AI_MENTOR_ROLES` | масив | `src/scripts/core/15-flow-spot.js:1748` |
| `aiMentorOpen` | функція | `src/scripts/core/15-flow-spot.js:1756` |
| `window.aiMentorOpen` | значення | `src/scripts/core/15-flow-spot.js:1769` |
| `aiMentorBarHTML` | функція | `src/scripts/core/15-flow-spot.js:1770` |
| `aiMentorEmptyHTML` | функція | `src/scripts/core/15-flow-spot.js:1782` |
| `aiMentorBind` | функція | `src/scripts/core/15-flow-spot.js:1794` |
| `aiMentorWeekStats` | функція | `src/scripts/core/15-flow-spot.js:1803` |
| `aiMentorWeekly` | функція | `src/scripts/core/15-flow-spot.js:1813` |
| `aiMentorRoleSheet` | функція | `src/scripts/core/15-flow-spot.js:1835` |
| `aiSumBusy` | значення | `src/scripts/core/15-flow-spot.js:1861` |
| `aiMaybeSummarize` | функція | `src/scripts/core/15-flow-spot.js:1862` |
| `AI_UI_FULL` | значення | `src/scripts/core/15-flow-spot.js:1886` |
| `aiChatSend` | функція | `src/scripts/core/15-flow-spot.js:1909` |
| `aiEngineSend` | функція | `src/scripts/core/15-flow-spot.js:1910` |
| `aiDict` | значення | `src/scripts/core/15-flow-spot.js:2077` |
| `aiMicUI` | функція | `src/scripts/core/15-flow-spot.js:2080` |
| `aiMicToggle` | функція | `src/scripts/core/15-flow-spot.js:2087` |
| `aiTalk` | значення | `src/scripts/core/15-flow-spot.js:2123` |
| `AI_TALK_IDLE` | значення | `src/scripts/core/15-flow-spot.js:2124` |
| `AI_TALK_HANDS_FREE` | значення | `src/scripts/core/15-flow-spot.js:2125` |
| `aiTalkT` | функція | `src/scripts/core/15-flow-spot.js:2126` |
| `aiTalkSpeakText` | функція | `src/scripts/core/15-flow-spot.js:2127` |
| `aiTalkPaint` | функція | `src/scripts/core/15-flow-spot.js:2131` |
| `aiTalkListen` | функція | `src/scripts/core/15-flow-spot.js:2149` |
| `aiTalkAsk` | функція | `src/scripts/core/15-flow-spot.js:2170` |
| `aiTalkSay` | функція | `src/scripts/core/15-flow-spot.js:2188` |
| `aiTalkClose` | функція | `src/scripts/core/15-flow-spot.js:2201` |
| `aiTalkOpen` | функція | `src/scripts/core/15-flow-spot.js:2209` |
| `aiTranscribeBlob` | функція | `src/scripts/core/15-flow-spot.js:2253` |
| `window.aiChatSheet` | значення | `src/scripts/core/15-flow-spot.js:2277` |
| `plStreak` | функція | `src/scripts/core/15-flow-spot.js:2279` |
| `heroWeekDays` | функція | `src/scripts/core/15-flow-spot.js:2299` |
| `heroMonthDays` | функція | `src/scripts/core/15-flow-spot.js:2316` |
| `renderHeroStreak` | функція | `src/scripts/core/15-flow-spot.js:2325` |
| `plBlocksDisplay` | функція | `src/scripts/core/15-flow-spot.js:2351` |
| `plFolderComplete` | функція | `src/scripts/core/15-flow-spot.js:2365` |
| `DOW_UA` | функція | `src/scripts/core/15-flow-spot.js:2370` |
| `plRuleDowsLabel` | функція | `src/scripts/core/15-flow-spot.js:2371` |
| `plFolderAddBlock` | функція | `src/scripts/core/15-flow-spot.js:2380` |
| `plFolderDaySheet` | функція | `src/scripts/core/15-flow-spot.js:2386` |
| `plFolderMonthSheet` | функція | `src/scripts/core/15-flow-spot.js:2441` |
| `plBlockEnd` | функція | `src/scripts/core/15-flow-spot.js:2504` |
| `plLinkTag` | функція | `src/scripts/core/15-flow-spot.js:2508` |
| `plScheduleStep` | функція | `src/scripts/core/15-flow-spot.js:2517` |
| `plCompleteBlock` | функція | `src/scripts/core/15-flow-spot.js:2534` |
| `plUncompleteEffects` | функція | `src/scripts/core/15-flow-spot.js:2591` |
| `plToast` | функція | `src/scripts/core/15-flow-spot.js:2608` |
| `plBlockSheet` | функція | `src/scripts/core/15-flow-spot.js:2616` |
| `plEditBlock` | функція | `src/scripts/core/15-flow-spot.js:2899` |
| `plRangeSheet` | функція | `src/scripts/core/15-flow-spot.js:2902` |

### `src/scripts/core/16-dashboard.js` — 90 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `FV_ORDER` | масив | `src/scripts/core/16-dashboard.js:7` |
| `FV_NAME` | обʼєкт | `src/scripts/core/16-dashboard.js:8` |
| `FV_COVER` | масив | `src/scripts/core/16-dashboard.js:9` |
| `fvNorm` | функція | `src/scripts/core/16-dashboard.js:10` |
| `homeFolderView` | значення | `src/scripts/core/16-dashboard.js:11` |
| `FOPT_DEF` | обʼєкт | `src/scripts/core/16-dashboard.js:16` |
| `foptParse` | функція | `src/scripts/core/16-dashboard.js:17` |
| `folderOpts` | значення | `src/scripts/core/16-dashboard.js:23` |
| `setFolderOpt` | функція | `src/scripts/core/16-dashboard.js:26` |
| `applyFolderViewIcon` | функція | `src/scripts/core/16-dashboard.js:32` |
| `setFolderView` | функція | `src/scripts/core/16-dashboard.js:37` |
| `R` | значення | `src/scripts/core/16-dashboard.js:45` |
| `moveOrderItem` | функція | `src/scripts/core/16-dashboard.js:48` |
| `enableFolderDrag` | функція | `src/scripts/core/16-dashboard.js:55` |
| `FC3_IC` | обʼєкт | `src/scripts/core/16-dashboard.js:205` |
| `fc3Svg` | функція | `src/scripts/core/16-dashboard.js:209` |
| `fc3Meta` | функція | `src/scripts/core/16-dashboard.js:211` |
| `fc3Ring` | функція | `src/scripts/core/16-dashboard.js:227` |
| `fc3RingBind` | функція | `src/scripts/core/16-dashboard.js:238` |
| `fc3Tile` | функція | `src/scripts/core/16-dashboard.js:253` |
| `fc3GroupRow` | функція | `src/scripts/core/16-dashboard.js:299` |
| `fc3Add` | функція | `src/scripts/core/16-dashboard.js:316` |
| `prioHeadLast` | значення | `src/scripts/core/16-dashboard.js:323` |
| `prioHeadReset` | функція | `src/scripts/core/16-dashboard.js:324` |
| `prioHeadMaybe` | функція | `src/scripts/core/16-dashboard.js:325` |
| `renderFolderCovers` | функція | `src/scripts/core/16-dashboard.js:331` |
| `openFolderFromList` | функція | `src/scripts/core/16-dashboard.js:363` |
| `addFolderOpenButton` | функція | `src/scripts/core/16-dashboard.js:369` |
| `renderFolderTools` | функція | `src/scripts/core/16-dashboard.js:378` |
| `renderDashboard` | функція | `src/scripts/core/16-dashboard.js:449` |
| `inputModal` | функція | `src/scripts/core/16-dashboard.js:571` |
| `createFolder` | функція | `src/scripts/core/16-dashboard.js:621` |
| `groupKids` | функція | `src/scripts/core/16-dashboard.js:644` |
| `hideFolderHint` | функція | `src/scripts/core/16-dashboard.js:648` |
| `isFolderGroup` | функція | `src/scripts/core/16-dashboard.js:653` |
| `window.isFolderGroup` | значення | `src/scripts/core/16-dashboard.js:654` |
| `fgIcon` | функція | `src/scripts/core/16-dashboard.js:655` |
| `fgSub` | функція | `src/scripts/core/16-dashboard.js:658` |
| `fgToast` | функція | `src/scripts/core/16-dashboard.js:665` |
| `fgSheet` | функція | `src/scripts/core/16-dashboard.js:666` |
| `openFolderGroup` | функція | `src/scripts/core/16-dashboard.js:678` |
| `GVIEW` | обʼєкт | `src/scripts/core/16-dashboard.js:711` |
| `gviewOf` | функція | `src/scripts/core/16-dashboard.js:712` |
| `openGroupAsChosen` | функція | `src/scripts/core/16-dashboard.js:713` |
| `window.openGroupAsChosen` | значення | `src/scripts/core/16-dashboard.js:720` |
| `openFolderGroupSpace` | функція | `src/scripts/core/16-dashboard.js:723` |
| `openFolderGroupIOS` | функція | `src/scripts/core/16-dashboard.js:767` |
| `openGroupViewSheet` | функція | `src/scripts/core/16-dashboard.js:788` |
| `openFolderPrioSheet` | функція | `src/scripts/core/16-dashboard.js:805` |
| `openFolderGroupAdd` | функція | `src/scripts/core/16-dashboard.js:826` |
| `openNewFolderChoice` | функція | `src/scripts/core/16-dashboard.js:844` |
| `openFolderMerge` | функція | `src/scripts/core/16-dashboard.js:860` |
| `FV_PREV` | обʼєкт | `src/scripts/core/16-dashboard.js:905` |
| `openFolderViewSheet` | функція | `src/scripts/core/16-dashboard.js:913` |
| `pgBarFolder` | функція | `src/scripts/core/16-dashboard.js:962` |
| `pgBarSwitchGroup` | функція | `src/scripts/core/16-dashboard.js:964` |
| `pgBarSync` | функція | `src/scripts/core/16-dashboard.js:969` |
| `pgBarHasCond` | функція | `src/scripts/core/16-dashboard.js:983` |
| `pgBarSwitchSheet` | функція | `src/scripts/core/16-dashboard.js:990` |
| `pgDocStripHTML` | функція | `src/scripts/core/16-dashboard.js:1011` |
| `pgDocStripBind` | функція | `src/scripts/core/16-dashboard.js:1021` |
| `pgBarMoreSheet` | функція | `src/scripts/core/16-dashboard.js:1029` |
| `pgBarInit` | функція | `src/scripts/core/16-dashboard.js:1040` |
| `createProjectFolder` | функція | `src/scripts/core/16-dashboard.js:1063` |
| `openPhotoCropEditor` | функція | `src/scripts/core/16-dashboard.js:1091` |
| `FM_IC` | обʼєкт | `src/scripts/core/16-dashboard.js:1163` |
| `fmIc` | функція | `src/scripts/core/16-dashboard.js:1185` |
| `fmRow` | функція | `src/scripts/core/16-dashboard.js:1186` |
| `FM_TYPE` | обʼєкт | `src/scripts/core/16-dashboard.js:1187` |
| `fmSwRow` | функція | `src/scripts/core/16-dashboard.js:1193` |
| `fmSwSet` | функція | `src/scripts/core/16-dashboard.js:1194` |
| `FM_VIEW` | масив | `src/scripts/core/16-dashboard.js:1195` |
| `openFolderMenu` | функція | `src/scripts/core/16-dashboard.js:1196` |
| `fmReturn` | функція | `src/scripts/core/16-dashboard.js:1234` |
| `fmBackLabel` | функція | `src/scripts/core/16-dashboard.js:1235` |
| `fmDocText` | функція | `src/scripts/core/16-dashboard.js:1238` |
| `fmCopyText` | функція | `src/scripts/core/16-dashboard.js:1258` |
| `fmPhotoData` | функція | `src/scripts/core/16-dashboard.js:1275` |
| `fmDupBusy` | значення | `src/scripts/core/16-dashboard.js:1285` |
| `fmDuplicate` | функція | `src/scripts/core/16-dashboard.js:1286` |
| `fmCopyTree` | функція | `src/scripts/core/16-dashboard.js:1326` |
| `fmSetView` | функція | `src/scripts/core/16-dashboard.js:1391` |
| `openFolderLook` | функція | `src/scripts/core/16-dashboard.js:1400` |
| `openFolderType` | функція | `src/scripts/core/16-dashboard.js:1416` |
| `closeFolderMenu` | функція | `src/scripts/core/16-dashboard.js:1438` |
| `openFolderIconPicker` | функція | `src/scripts/core/16-dashboard.js:1447` |
| `folderPathName` | функція | `src/scripts/core/16-dashboard.js:1482` |
| `openFolderMovePicker` | функція | `src/scripts/core/16-dashboard.js:1484` |
| `folderAction` | функція | `src/scripts/core/16-dashboard.js:1525` |
| `pickFolderPhoto` | функція | `src/scripts/core/16-dashboard.js:1581` |

### `src/scripts/core/17-folder-render.js` — 2 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `debtTotals` | функція | `src/scripts/core/17-folder-render.js:5` |
| `debtSummary` | функція | `src/scripts/core/17-folder-render.js:10` |

### `src/scripts/core/18-debts.js` — 24 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `CUR` | обʼєкт | `src/scripts/core/18-debts.js:5` |
| `DEBT_KEY` | значення | `src/scripts/core/18-debts.js:6` |
| `debtKind` | значення | `src/scripts/core/18-debts.js:7` |
| `debtSave` | функція | `src/scripts/core/18-debts.js:15` |
| `initials` | функція | `src/scripts/core/18-debts.js:18` |
| `sanitizeRich` | функція | `src/scripts/core/18-debts.js:27` |
| `safeHref` | функція | `src/scripts/core/18-debts.js:58` |
| `sanitizeStoredRich` | функція | `src/scripts/core/18-debts.js:69` |
| `safeImg` | функція | `src/scripts/core/18-debts.js:91` |
| `balance` | функція | `src/scripts/core/18-debts.js:107` |
| `debtRateParse` | функція | `src/scripts/core/18-debts.js:111` |
| `debtRate` | функція | `src/scripts/core/18-debts.js:112` |
| `debtMonthInterest` | функція | `src/scripts/core/18-debts.js:113` |
| `debtSaveHint` | функція | `src/scripts/core/18-debts.js:114` |
| `debtRender` | функція | `src/scripts/core/18-debts.js:130` |
| `toggleDebtSync` | функція | `src/scripts/core/18-debts.js:170` |
| `curId` | значення | `src/scripts/core/18-debts.js:200` |
| `openModal` | функція | `src/scripts/core/18-debts.js:201` |
| `closeModal` | функція | `src/scripts/core/18-debts.js:204` |
| `renderModal` | функція | `src/scripts/core/18-debts.js:207` |
| `debtRateBtn` | функція | `src/scripts/core/18-debts.js:238` |
| `askOp` | функція | `src/scripts/core/18-debts.js:249` |
| `commitOp` | функція | `src/scripts/core/18-debts.js:258` |
| `delOp` | функція | `src/scripts/core/18-debts.js:267` |

### `src/scripts/core/19-spending.js` — 14 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `SKEY` | значення | `src/scripts/core/19-spending.js:2` |
| `spends` | масив | `src/scripts/core/19-spending.js:3` |
| `CATS` | обʼєкт | `src/scripts/core/19-spending.js:5` |
| `CAT_ORDER` | масив | `src/scripts/core/19-spending.js:16` |
| `categorize` | функція | `src/scripts/core/19-spending.js:18` |
| `parseLine` | функція | `src/scripts/core/19-spending.js:27` |
| `saveSpend` | функція | `src/scripts/core/19-spending.js:43` |
| `spendOps` | функція | `src/scripts/core/19-spending.js:49` |
| `migrateSpendsToFin` | функція | `src/scripts/core/19-spending.js:50` |
| `spendTotal` | функція | `src/scripts/core/19-spending.js:64` |
| `delSpend` | функція | `src/scripts/core/19-spending.js:76` |
| `renderSpend` | функція | `src/scripts/core/19-spending.js:78` |
| `exportSpend` | функція | `src/scripts/core/19-spending.js:126` |
| `clearSpend` | функція | `src/scripts/core/19-spending.js:135` |

### `src/scripts/core/20-work.js` — 63 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `workSessions` | масив | `src/scripts/core/20-work.js:2` |
| `workRate` | значення | `src/scripts/core/20-work.js:3` |
| `workCur` | значення | `src/scripts/core/20-work.js:4` |
| `workMonth` | функція | `src/scripts/core/20-work.js:5` |
| `workPayday` | значення | `src/scripts/core/20-work.js:6` |
| `workLag` | значення | `src/scripts/core/20-work.js:7` |
| `workAcc` | значення | `src/scripts/core/20-work.js:8` |
| `WORKKEY` | значення | `src/scripts/core/20-work.js:9` |
| `workCfgJson` | функція | `src/scripts/core/20-work.js:11` |
| `saveWork` | функція | `src/scripts/core/20-work.js:12` |
| `workPayDate` | функція | `src/scripts/core/20-work.js:17` |
| `workNextPay` | функція | `src/scripts/core/20-work.js:24` |
| `workAccList` | функція | `src/scripts/core/20-work.js:35` |
| `workAccId` | функція | `src/scripts/core/20-work.js:36` |
| `workHoursOn` | функція | `src/scripts/core/20-work.js:37` |
| `workSessionsIn` | функція | `src/scripts/core/20-work.js:38` |
| `WK_MONTHS` | функція | `src/scripts/core/20-work.js:40` |
| `renderWorkCal` | функція | `src/scripts/core/20-work.js:41` |
| `wkmDate` | значення | `src/scripts/core/20-work.js:71` |
| `workTapDay` | функція | `src/scripts/core/20-work.js:72` |
| `wkmHoursVal` | функція | `src/scripts/core/20-work.js:83` |
| `wkmRate` | функція | `src/scripts/core/20-work.js:84` |
| `wkmRenderChips` | функція | `src/scripts/core/20-work.js:85` |
| `wkmUpdateMoney` | функція | `src/scripts/core/20-work.js:93` |
| `wkmClose` | функція | `src/scripts/core/20-work.js:98` |
| `wkmSave` | функція | `src/scripts/core/20-work.js:99` |
| `ymOffset` | функція | `src/scripts/core/20-work.js:138` |
| `renderWorkMonthStrip` | функція | `src/scripts/core/20-work.js:144` |
| `renderWorkSalary` | функція | `src/scripts/core/20-work.js:160` |
| `pluralDaysWk` | функція | `src/scripts/core/20-work.js:190` |
| `workPostedSal` | обʼєкт | `src/scripts/core/20-work.js:193` |
| `workExtras` | масив | `src/scripts/core/20-work.js:194` |
| `WKEXTRAKEY` | значення | `src/scripts/core/20-work.js:195` |
| `wkBlocks` | обʼєкт | `src/scripts/core/20-work.js:197` |
| `WKBLKKEY` | значення | `src/scripts/core/20-work.js:198` |
| `saveWkBlocks` | функція | `src/scripts/core/20-work.js:199` |
| `applyWkBlocks` | функція | `src/scripts/core/20-work.js:200` |
| `saveExtras` | функція | `src/scripts/core/20-work.js:211` |
| `EXTRA_META` | обʼєкт | `src/scripts/core/20-work.js:212` |
| `extrasIn` | функція | `src/scripts/core/20-work.js:213` |
| `extrasNet` | функція | `src/scripts/core/20-work.js:214` |
| `extraKind` | значення | `src/scripts/core/20-work.js:215` |
| `addExtra` | функція | `src/scripts/core/20-work.js:216` |
| `extraSave` | функція | `src/scripts/core/20-work.js:231` |
| `delExtra` | функція | `src/scripts/core/20-work.js:247` |
| `renderExtras` | функція | `src/scripts/core/20-work.js:248` |
| `salWorkAmt` | функція | `src/scripts/core/20-work.js:277` |
| `salPartsIn` | функція | `src/scripts/core/20-work.js:278` |
| `salState` | функція | `src/scripts/core/20-work.js:279` |
| `salGotSheet` | функція | `src/scripts/core/20-work.js:289` |
| `workPlannedTotal` | функція | `src/scripts/core/20-work.js:363` |
| `allocMovedIn` | функція | `src/scripts/core/20-work.js:368` |
| `allocSalOp` | функція | `src/scripts/core/20-work.js:370` |
| `openAllocModal` | функція | `src/scripts/core/20-work.js:371` |
| `allocUpdateSummary` | функція | `src/scripts/core/20-work.js:406` |
| `allocSave` | функція | `src/scripts/core/20-work.js:417` |
| `renderWork` | функція | `src/scripts/core/20-work.js:455` |
| `workShiftMonth` | функція | `src/scripts/core/20-work.js:569` |
| `salPushGuard` | функція | `src/scripts/core/20-work.js:578` |
| `pushWorkBatch` | функція | `src/scripts/core/20-work.js:586` |
| `pushWorkToFin` | функція | `src/scripts/core/20-work.js:600` |
| `delWork` | функція | `src/scripts/core/20-work.js:621` |
| `clearWorkMonth` | функція | `src/scripts/core/20-work.js:631` |

### `src/scripts/core/21-patterns.js` — 6 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `PAT_CKEY` | значення | `src/scripts/core/21-patterns.js:8` |
| `patChains` | масив | `src/scripts/core/21-patterns.js:9` |
| `patSaveTrans` | функція | `src/scripts/core/21-patterns.js:10` |
| `patDaysFrom` | функція | `src/scripts/core/21-patterns.js:13` |
| `patTCheck` | функція | `src/scripts/core/21-patterns.js:21` |
| `patLast7` | функція | `src/scripts/core/21-patterns.js:29` |

### `src/scripts/core/22-diary.js` — 115 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `DIARY_KEY` | значення | `src/scripts/core/22-diary.js:2` |
| `DIAINS_KEY` | значення | `src/scripts/core/22-diary.js:3` |
| `DIABOOKS_KEY` | значення | `src/scripts/core/22-diary.js:4` |
| `diaryEntries` | обʼєкт | `src/scripts/core/22-diary.js:8` |
| `diaInsights` | обʼєкт | `src/scripts/core/22-diary.js:9` |
| `diaBooks` | обʼєкт | `src/scripts/core/22-diary.js:10` |
| `diaSelDate` | значення | `src/scripts/core/22-diary.js:11` |
| `diaSaveTimer` | значення | `src/scripts/core/22-diary.js:12` |
| `diaTab` | значення | `src/scripts/core/22-diary.js:13` |
| `diaViewWeek` | значення | `src/scripts/core/22-diary.js:14` |
| `diaCurBook` | значення | `src/scripts/core/22-diary.js:15` |
| `DIA_MONTHS` | функція | `src/scripts/core/22-diary.js:16` |
| `DIA_MOODS` | масив | `src/scripts/core/22-diary.js:17` |
| `diaEsc` | функція | `src/scripts/core/22-diary.js:18` |
| `diaPlural` | функція | `src/scripts/core/22-diary.js:19` |
| `saveDiaryEntries` | функція | `src/scripts/core/22-diary.js:20` |
| `saveDiaInsights` | функція | `src/scripts/core/22-diary.js:24` |
| `saveDiaBooks` | функція | `src/scripts/core/22-diary.js:25` |
| `diaFmtDate` | функція | `src/scripts/core/22-diary.js:26` |
| `diaFmtYmd` | функція | `src/scripts/core/22-diary.js:35` |
| `diaDs` | функція | `src/scripts/core/22-diary.js:37` |
| `diaAddDays` | функція | `src/scripts/core/22-diary.js:38` |
| `diaMonday` | функція | `src/scripts/core/22-diary.js:39` |
| `diaFmtRange` | функція | `src/scripts/core/22-diary.js:41` |
| `diaHasEntry` | функція | `src/scripts/core/22-diary.js:50` |
| `diaStreakCalc` | функція | `src/scripts/core/22-diary.js:51` |
| `diaLangEn` | функція | `src/scripts/core/22-diary.js:63` |
| `diaCalHTML` | функція | `src/scripts/core/22-diary.js:64` |
| `DIA_MOOD_W` | обʼєкт | `src/scripts/core/22-diary.js:79` |
| `diaMoodWord` | функція | `src/scripts/core/22-diary.js:80` |
| `DIA_Q` | масив | `src/scripts/core/22-diary.js:82` |
| `diaQShift` | значення | `src/scripts/core/22-diary.js:113` |
| `diaQuestion` | функція | `src/scripts/core/22-diary.js:114` |
| `diaDayTitle` | функція | `src/scripts/core/22-diary.js:118` |
| `diaYearAgoHTML` | функція | `src/scripts/core/22-diary.js:123` |
| `DIA_DS_RE` | значення | `src/scripts/core/22-diary.js:134` |
| `diaLabels` | функція | `src/scripts/core/22-diary.js:136` |
| `goDiary` | функція | `src/scripts/core/22-diary.js:141` |
| `window.goDiary` | значення | `src/scripts/core/22-diary.js:143` |
| `window.diaTypeIn` | функція | `src/scripts/core/22-diary.js:146` |
| `window.flowSearchDiary` | функція | `src/scripts/core/22-diary.js:160` |
| `diaShowTab` | функція | `src/scripts/core/22-diary.js:168` |
| `diaMoodOf` | функція | `src/scripts/core/22-diary.js:181` |
| `diaSetMood` | функція | `src/scripts/core/22-diary.js:188` |
| `diaRenderStreak` | функція | `src/scripts/core/22-diary.js:196` |
| `renderDiary` | функція | `src/scripts/core/22-diary.js:205` |
| `window.renderDiary` | значення | `src/scripts/core/22-diary.js:285` |
| `diaWeekDss` | функція | `src/scripts/core/22-diary.js:324` |
| `diaWeekAvg` | функція | `src/scripts/core/22-diary.js:325` |
| `renderDiaView` | функція | `src/scripts/core/22-diary.js:326` |
| `diaMonthCur` | значення | `src/scripts/core/22-diary.js:379` |
| `diaRenderMonth` | функція | `src/scripts/core/22-diary.js:380` |
| `diaMonthShift` | функція | `src/scripts/core/22-diary.js:403` |
| `diaWeekAnalyze` | функція | `src/scripts/core/22-diary.js:412` |
| `diaMoodBusy` | значення | `src/scripts/core/22-diary.js:446` |
| `diaMoodBatch` | функція | `src/scripts/core/22-diary.js:447` |
| `diaShelf` | функція | `src/scripts/core/22-diary.js:481` |
| `diaBookName` | функція | `src/scripts/core/22-diary.js:487` |
| `diaCreateBook` | функція | `src/scripts/core/22-diary.js:488` |
| `window.__diaBooksApplyRemote` | функція | `src/scripts/core/22-diary.js:501` |
| `diaFolderOf` | функція | `src/scripts/core/22-diary.js:541` |
| `diaBooksForFolder` | функція | `src/scripts/core/22-diary.js:542` |
| `diaBookSetFolder` | функція | `src/scripts/core/22-diary.js:543` |
| `diaBookLast` | функція | `src/scripts/core/22-diary.js:550` |
| `diaNewBookInFolder` | функція | `src/scripts/core/22-diary.js:556` |
| `diaPickBookForFolder` | функція | `src/scripts/core/22-diary.js:567` |
| `window.diaBooksForFolder` | значення | `src/scripts/core/22-diary.js:576` |
| `window.diaMoodLabel` | функція | `src/scripts/core/22-diary.js:579` |
| `diaFolderStats` | функція | `src/scripts/core/22-diary.js:583` |
| `window.diaFolderStats` | значення | `src/scripts/core/22-diary.js:610` |
| `diaN1` | функція | `src/scripts/core/22-diary.js:611` |
| `window.diaN1` | значення | `src/scripts/core/22-diary.js:612` |
| `diaChartSVG` | функція | `src/scripts/core/22-diary.js:614` |
| `danDays` | значення | `src/scripts/core/22-diary.js:626` |
| `diaAnalysisOpen` | функція | `src/scripts/core/22-diary.js:627` |
| `window.diaAnalysisOpen` | значення | `src/scripts/core/22-diary.js:663` |
| `window.diaFolderDigest` | функція | `src/scripts/core/22-diary.js:664` |
| `window.diaBookLast` | значення | `src/scripts/core/22-diary.js:676` |
| `window.diaNewBookInFolder` | значення | `src/scripts/core/22-diary.js:677` |
| `window.diaPickBookForFolder` | значення | `src/scripts/core/22-diary.js:678` |
| `diaUpsertEntry` | функція | `src/scripts/core/22-diary.js:680` |
| `goDiaryBook` | функція | `src/scripts/core/22-diary.js:688` |
| `window.goDiaryBook` | значення | `src/scripts/core/22-diary.js:689` |
| `DIA_I_FOLDER` | значення | `src/scripts/core/22-diary.js:692` |
| `DIA_BOOK_EMOJIS` | масив | `src/scripts/core/22-diary.js:693` |
| `DIA_BOOK_COLORS` | масив | `src/scripts/core/22-diary.js:694` |
| `diaNewEmoji` | значення | `src/scripts/core/22-diary.js:695` |
| `renderDiaBooks` | функція | `src/scripts/core/22-diary.js:696` |
| `diaBookMonth` | значення | `src/scripts/core/22-diary.js:729` |
| `diaBookOpenId` | значення | `src/scripts/core/22-diary.js:730` |
| `renderDiaBook` | функція | `src/scripts/core/22-diary.js:731` |
| `DIA_DMOODS` | масив | `src/scripts/core/22-diary.js:792` |
| `diaEn` | функція | `src/scripts/core/22-diary.js:796` |
| `diaMoodLabel` | функція | `src/scripts/core/22-diary.js:797` |
| `DIA_PARSE_TOOL` | обʼєкт | `src/scripts/core/22-diary.js:798` |
| `diaParsing` | обʼєкт | `src/scripts/core/22-diary.js:805` |
| `diaCleanData` | функція | `src/scripts/core/22-diary.js:807` |
| `diaFindEntry` | функція | `src/scripts/core/22-diary.js:816` |
| `diaRerenderBook` | функція | `src/scripts/core/22-diary.js:817` |
| `DIA_PARSE_MODEL` | значення | `src/scripts/core/22-diary.js:819` |
| `diaParseEntry` | функція | `src/scripts/core/22-diary.js:820` |
| `diaDataHTML` | функція | `src/scripts/core/22-diary.js:859` |
| `diaDataSheet` | функція | `src/scripts/core/22-diary.js:872` |
| `diaRec` | значення | `src/scripts/core/22-diary.js:963` |
| `diaFmtDur` | функція | `src/scripts/core/22-diary.js:964` |
| `diaPlayAudio` | функція | `src/scripts/core/22-diary.js:965` |
| `DIA_KEEP_KEY` | значення | `src/scripts/core/22-diary.js:966` |
| `diaKeepOn` | функція | `src/scripts/core/22-diary.js:967` |
| `diaKeepPaint` | функція | `src/scripts/core/22-diary.js:969` |
| `diaDiaryReady` | функція | `src/scripts/core/22-diary.js:979` |
| `diaRecord` | функція | `src/scripts/core/22-diary.js:980` |
| `diaVoiceSave` | функція | `src/scripts/core/22-diary.js:1009` |
| `window.diaRecord` | значення | `src/scripts/core/22-diary.js:1028` |
| `diaBookRec` | значення | `src/scripts/core/22-diary.js:1033` |
| `diaBookRecord` | функція | `src/scripts/core/22-diary.js:1034` |

### `src/scripts/core/22a-blocks.js` — 8 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `BLOCKS` | масив | `src/scripts/core/22a-blocks.js:32` |
| `BLOCKS_OLD` | обʼєкт | `src/scripts/core/22a-blocks.js:87` |
| `blkLang` | функція | `src/scripts/core/22a-blocks.js:96` |
| `blkDef` | функція | `src/scripts/core/22a-blocks.js:97` |
| `blkId` | функція | `src/scripts/core/22a-blocks.js:111` |
| `blkNote` | функція | `src/scripts/core/22a-blocks.js:112` |
| `blkInBoard` | функція | `src/scripts/core/22a-blocks.js:113` |
| `blkMake` | функція | `src/scripts/core/22a-blocks.js:114` |

### `src/scripts/core/23-board.js` — 30 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `BKEY` | значення | `src/scripts/core/23-board.js:2` |
| `boards` | обʼєкт | `src/scripts/core/23-board.js:3` |
| `boardKey` | значення | `src/scripts/core/23-board.js:4` |
| `folderPath` | масив | `src/scripts/core/23-board.js:5` |
| `curBoard` | функція | `src/scripts/core/23-board.js:7` |
| `blocks` | масив | `src/scripts/core/23-board.js:8` |
| `syncBlocks` | функція | `src/scripts/core/23-board.js:9` |
| `window.__boardApplyRemote` | функція | `src/scripts/core/23-board.js:44` |
| `resortPinned` | функція | `src/scripts/core/23-board.js:65` |
| `BLOCK_TYPES` | обʼєкт | `src/scripts/core/23-board.js:75` |
| `ICONS` | обʼєкт | `src/scripts/core/23-board.js:118` |
| `blockIcon` | функція | `src/scripts/core/23-board.js:150` |
| `blockSearchText` | функція | `src/scripts/core/23-board.js:159` |
| `collectBlocks` | функція | `src/scripts/core/23-board.js:175` |
| `window.flowSearchBoards` | функція | `src/scripts/core/23-board.js:184` |
| `window.flowOpenBlock` | функція | `src/scripts/core/23-board.js:201` |
| `undoSnapshot` | значення | `src/scripts/core/23-board.js:220` |
| `snapshotForUndo` | функція | `src/scripts/core/23-board.js:221` |
| `flowUndoToast` | функція | `src/scripts/core/23-board.js:234` |
| `window.flowUndoToast` | значення | `src/scripts/core/23-board.js:244` |
| `hideUndo` | функція | `src/scripts/core/23-board.js:245` |
| `doUndo` | функція | `src/scripts/core/23-board.js:246` |
| `INBOX_TITLE` | значення | `src/scripts/core/23-board.js:267` |
| `INBOX_FKEY` | значення | `src/scripts/core/23-board.js:268` |
| `ensureInboxFolder` | функція | `src/scripts/core/23-board.js:269` |
| `openQuickCapture` | функція | `src/scripts/core/23-board.js:282` |
| `closeQuickCapture` | функція | `src/scripts/core/23-board.js:288` |
| `saveQuickCapture` | функція | `src/scripts/core/23-board.js:289` |
| `window.flowQuickCapture` | значення | `src/scripts/core/23-board.js:317` |
| `window.flowOpenInbox` | функція | `src/scripts/core/23-board.js:319` |

### `src/scripts/core/24-reminders.js` — 17 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `setTaskReminder` | функція | `src/scripts/core/24-reminders.js:3` |
| `toLocalInput` | функція | `src/scripts/core/24-reminders.js:18` |
| `remindLabel` | функція | `src/scripts/core/24-reminders.js:22` |
| `parseLocalInput` | функція | `src/scripts/core/24-reminders.js:32` |
| `reminderTimers` | обʼєкт | `src/scripts/core/24-reminders.js:38` |
| `scheduleReminder` | функція | `src/scripts/core/24-reminders.js:39` |
| `remindShown` | обʼєкт | `src/scripts/core/24-reminders.js:51` |
| `fireReminder` | функція | `src/scripts/core/24-reminders.js:52` |
| `rescheduleAllReminders` | функція | `src/scripts/core/24-reminders.js:63` |
| `checkDueReminders` | функція | `src/scripts/core/24-reminders.js:76` |
| `window.flowSetTaskReminder` | значення | `src/scripts/core/24-reminders.js:101` |
| `plScheduleReminder` | функція | `src/scripts/core/24-reminders.js:104` |
| `plFireReminder` | функція | `src/scripts/core/24-reminders.js:113` |
| `plRescheduleReminders` | функція | `src/scripts/core/24-reminders.js:124` |
| `plCheckDueReminders` | функція | `src/scripts/core/24-reminders.js:133` |
| `saveBoard` | функція | `src/scripts/core/24-reminders.js:153` |
| `buildBlock` | функція | `src/scripts/core/24-reminders.js:158` |

### `src/scripts/core/25-reader.js` — 40 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `BookDB` | значення | `src/scripts/core/25-reader.js:6` |
| `loadScriptOnce` | функція | `src/scripts/core/25-reader.js:28` |
| `pickBookFile` | функція | `src/scripts/core/25-reader.js:48` |
| `rdrCfg` | обʼєкт | `src/scripts/core/25-reader.js:74` |
| `RDR_CFG_KEY` | значення | `src/scripts/core/25-reader.js:75` |
| `loadRdrCfg` | функція | `src/scripts/core/25-reader.js:76` |
| `saveRdrCfg` | функція | `src/scripts/core/25-reader.js:79` |
| `applyRdrCfg` | функція | `src/scripts/core/25-reader.js:80` |
| `rdrBook` | значення | `src/scripts/core/25-reader.js:97` |
| `rdrFrom` | значення | `src/scripts/core/25-reader.js:98` |
| `pdfPages` | масив | `src/scripts/core/25-reader.js:99` |
| `rdrChapters` | масив | `src/scripts/core/25-reader.js:100` |
| `rdrRestoreTo` | значення | `src/scripts/core/25-reader.js:101` |
| `setRdrLoading` | функція | `src/scripts/core/25-reader.js:103` |
| `openReader` | функція | `src/scripts/core/25-reader.js:109` |
| `renderTextBook` | функція | `src/scripts/core/25-reader.js:145` |
| `mdToHtml` | функція | `src/scripts/core/25-reader.js:164` |
| `inlineMd` | функція | `src/scripts/core/25-reader.js:183` |
| `renderEpub` | функція | `src/scripts/core/25-reader.js:193` |
| `readZipText` | функція | `src/scripts/core/25-reader.js:233` |
| `normalizeZipPath` | функція | `src/scripts/core/25-reader.js:234` |
| `EPUB_TAGS` | обʼєкт | `src/scripts/core/25-reader.js:246` |
| `EPUB_DROP` | обʼєкт | `src/scripts/core/25-reader.js:251` |
| `sanitizeEpubHtml` | функція | `src/scripts/core/25-reader.js:254` |
| `epubCopyKids` | функція | `src/scripts/core/25-reader.js:260` |
| `epubImgSrc` | функція | `src/scripts/core/25-reader.js:293` |
| `embedEpubImages` | функція | `src/scripts/core/25-reader.js:300` |
| `renderPdf` | функція | `src/scripts/core/25-reader.js:316` |
| `repaintPdfZoom` | функція | `src/scripts/core/25-reader.js:358` |
| `buildToc` | функція | `src/scripts/core/25-reader.js:378` |
| `scrollFraction` | функція | `src/scripts/core/25-reader.js:390` |
| `restoreScroll` | функція | `src/scripts/core/25-reader.js:395` |
| `rdrSaveTimer` | значення | `src/scripts/core/25-reader.js:401` |
| `rdrTotalWords` | значення | `src/scripts/core/25-reader.js:402` |
| `RDR_WPM` | значення | `src/scripts/core/25-reader.js:403` |
| `updateRdrProgressUI` | функція | `src/scripts/core/25-reader.js:404` |
| `initReader` | функція | `src/scripts/core/25-reader.js:443` |
| `openBmSheet` | функція | `src/scripts/core/25-reader.js:513` |
| `renderMarks` | функція | `src/scripts/core/25-reader.js:531` |
| `addBookmark` | функція | `src/scripts/core/25-reader.js:551` |

### `src/scripts/core/26-blocks-render.js` — 16 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `isContainer` | функція | `src/scripts/core/26-blocks-render.js:2` |
| `findBlockDeep` | функція | `src/scripts/core/26-blocks-render.js:3` |
| `findParentArr` | функція | `src/scripts/core/26-blocks-render.js:15` |
| `delBlock` | функція | `src/scripts/core/26-blocks-render.js:25` |
| `getBlock` | функція | `src/scripts/core/26-blocks-render.js:37` |
| `renderBoard` | функція | `src/scripts/core/26-blocks-render.js:42` |
| `defaultSize` | функція | `src/scripts/core/26-blocks-render.js:51` |
| `autoSize` | функція | `src/scripts/core/26-blocks-render.js:56` |
| `szClass` | функція | `src/scripts/core/26-blocks-render.js:69` |
| `headBar` | функція | `src/scripts/core/26-blocks-render.js:75` |
| `BENTO_SKIP` | обʼєкт | `src/scripts/core/26-blocks-render.js:98` |
| `renderTileFull` | функція | `src/scripts/core/26-blocks-render.js:100` |
| `bentoSectionsHtml` | функція | `src/scripts/core/26-blocks-render.js:113` |
| `renderTile` | функція | `src/scripts/core/26-blocks-render.js:143` |
| `focusItem` | функція | `src/scripts/core/26-blocks-render.js:607` |
| `bindTiles` | функція | `src/scripts/core/26-blocks-render.js:616` |

### `src/scripts/core/27-canvas.js` — 46 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `openCardStyle` | функція | `src/scripts/core/27-canvas.js:2` |
| `escAttr` | функція | `src/scripts/core/27-canvas.js:24` |
| `migrate` | функція | `src/scripts/core/27-canvas.js:29` |
| `normalizeBlocks` | функція | `src/scripts/core/27-canvas.js:35` |
| `inboxMigrateOnce` | функція | `src/scripts/core/27-canvas.js:66` |
| `agencyPurgeOnce` | функція | `src/scripts/core/27-canvas.js:107` |
| `migSpacePurge` | функція | `src/scripts/core/27-canvas.js:144` |
| `migLegacyWidgets` | функція | `src/scripts/core/27-canvas.js:175` |
| `migBoardPat` | функція | `src/scripts/core/27-canvas.js:177` |
| `migForceLayoutOff` | функція | `src/scripts/core/27-canvas.js:183` |
| `MIGRATIONS_ONCE` | масив | `src/scripts/core/27-canvas.js:213` |
| `migDeferred` | значення | `src/scripts/core/27-canvas.js:235` |
| `runMigrations` | функція | `src/scripts/core/27-canvas.js:236` |
| `applyFolderCfgRaw` | функція | `src/scripts/core/27-canvas.js:275` |
| `applyFolderOrderRaw` | функція | `src/scripts/core/27-canvas.js:299` |
| `loadInFlight` | значення | `src/scripts/core/27-canvas.js:309` |
| `load` | функція | `src/scripts/core/27-canvas.js:310` |
| `loadOnce` | функція | `src/scripts/core/27-canvas.js:315` |
| `vv` | значення | `src/scripts/core/27-canvas.js:550` |
| `FIELD` | значення | `src/scripts/core/27-canvas.js:551` |
| `isField` | функція | `src/scripts/core/27-canvas.js:553` |
| `ruler` | значення | `src/scripts/core/27-canvas.js:562` |
| `fullHeight` | функція | `src/scripts/core/27-canvas.js:563` |
| `kbHeight` | функція | `src/scripts/core/27-canvas.js:572` |
| `kbSettle` | значення | `src/scripts/core/27-canvas.js:578` |
| `syncKb` | функція | `src/scripts/core/27-canvas.js:579` |
| `unshift` | функція | `src/scripts/core/27-canvas.js:592` |
| `DOCKED` | значення | `src/scripts/core/27-canvas.js:599` |
| `BARS` | значення | `src/scripts/core/27-canvas.js:602` |
| `scroller` | функція | `src/scripts/core/27-canvas.js:604` |
| `inFixed` | функція | `src/scripts/core/27-canvas.js:611` |
| `caretRect` | функція | `src/scripts/core/27-canvas.js:618` |
| `ensureVisible` | функція | `src/scripts/core/27-canvas.js:627` |
| `liftEl` | значення | `src/scripts/core/27-canvas.js:664` |
| `liftTarget` | функція | `src/scripts/core/27-canvas.js:665` |
| `liftDrop` | функція | `src/scripts/core/27-canvas.js:672` |
| `kbRoot` | функція | `src/scripts/core/27-canvas.js:681` |
| `liftApply` | функція | `src/scripts/core/27-canvas.js:692` |
| `lift` | функція | `src/scripts/core/27-canvas.js:725` |
| `liftWatch` | функція | `src/scripts/core/27-canvas.js:726` |
| `guardT` | значення | `src/scripts/core/27-canvas.js:729` |
| `guard` | функція | `src/scripts/core/27-canvas.js:730` |
| `typeT` | значення | `src/scripts/core/27-canvas.js:748` |
| `VISION_FKEY` | значення | `src/scripts/core/27-canvas.js:775` |
| `migrateFolderPhotosOnce` | функція | `src/scripts/core/27-canvas.js:782` |
| `removeSystemSeedFoldersOnce` | функція | `src/scripts/core/27-canvas.js:800` |

### `src/scripts/core/28-vision.js` — 3 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `VZKEY` | значення | `src/scripts/core/28-vision.js:5` |
| `vzData` | обʼєкт | `src/scripts/core/28-vision.js:6` |
| `vzNorm` | функція | `src/scripts/core/28-vision.js:8` |

### `src/scripts/core/29-more-screen.js` — 36 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `window.FLOW_LEGAL` | значення | `src/scripts/core/29-more-screen.js:9` |
| `window.flowLegalUrl` | функція | `src/scripts/core/29-more-screen.js:10` |
| `LITE_DOORS` | масив | `src/scripts/core/29-more-screen.js:26` |
| `ico` | функція | `src/scripts/core/29-more-screen.js:31` |
| `chev` | функція | `src/scripts/core/29-more-screen.js:32` |
| `rowHTML` | функція | `src/scripts/core/29-more-screen.js:33` |
| `renderMore` | функція | `src/scripts/core/29-more-screen.js:38` |
| `capD` | функція | `src/scripts/core/29-more-screen.js:58` |
| `capSub` | функція | `src/scripts/core/29-more-screen.js:59` |
| `capSheet` | функція | `src/scripts/core/29-more-screen.js:60` |
| `MSEC` | масив | `src/scripts/core/29-more-screen.js:79` |
| `moreIsWide` | функція | `src/scripts/core/29-more-screen.js:81` |
| `renderMoreIndex` | функція | `src/scripts/core/29-more-screen.js:83` |
| `moreShowSection` | функція | `src/scripts/core/29-more-screen.js:91` |
| `window.moreShowSection` | значення | `src/scripts/core/29-more-screen.js:100` |
| `moreSearchHit` | функція | `src/scripts/core/29-more-screen.js:106` |
| `moreSearchApply` | функція | `src/scripts/core/29-more-screen.js:111` |
| `openMoreSheet` | функція | `src/scripts/core/29-more-screen.js:140` |
| `goMore` | функція | `src/scripts/core/29-more-screen.js:152` |
| `window.goMore` | значення | `src/scripts/core/29-more-screen.js:159` |
| `escA` | функція | `src/scripts/core/29-more-screen.js:162` |
| `safeImgA` | функція | `src/scripts/core/29-more-screen.js:163` |
| `readAvatarFile` | функція | `src/scripts/core/29-more-screen.js:165` |
| `syncLabel` | функція | `src/scripts/core/29-more-screen.js:186` |
| `flowStorageInfo` | функція | `src/scripts/core/29-more-screen.js:204` |
| `fmtMem` | функція | `src/scripts/core/29-more-screen.js:213` |
| `fillMemRow` | функція | `src/scripts/core/29-more-screen.js:214` |
| `renderAccount` | функція | `src/scripts/core/29-more-screen.js:229` |
| `window.renderAccount` | значення | `src/scripts/core/29-more-screen.js:676` |
| `maskMail` | функція | `src/scripts/core/29-more-screen.js:683` |
| `foreignWipe` | функція | `src/scripts/core/29-more-screen.js:684` |
| `foreignAsk` | функція | `src/scripts/core/29-more-screen.js:699` |
| `window.flowForeignAsk` | значення | `src/scripts/core/29-more-screen.js:709` |
| `hm` | значення | `src/scripts/core/29-more-screen.js:722` |
| `na` | функція | `src/scripts/core/29-more-screen.js:723` |
| `nm` | значення | `src/scripts/core/29-more-screen.js:724` |

### `src/scripts/core/30-dev-gate.js` — 5 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `UP_DEV_HASHES` | масив | `src/scripts/core/30-dev-gate.js:10` |
| `upDevProbe` | значення | `src/scripts/core/30-dev-gate.js:12` |
| `upDevOn` | функція | `src/scripts/core/30-dev-gate.js:15` |
| `upSha256` | функція | `src/scripts/core/30-dev-gate.js:33` |
| `window.upDevOn` | значення | `src/scripts/core/30-dev-gate.js:39` |

### `src/scripts/core/32-global-search.js` — 13 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `LIM` | значення | `src/scripts/core/32-global-search.js:6` |
| `gsEsc` | функція | `src/scripts/core/32-global-search.js:7` |
| `gsRe` | функція | `src/scripts/core/32-global-search.js:8` |
| `gsMark` | функція | `src/scripts/core/32-global-search.js:9` |
| `gsSnip` | функція | `src/scripts/core/32-global-search.js:13` |
| `ov` | значення | `src/scripts/core/32-global-search.js:20` |
| `ensureOv` | функція | `src/scripts/core/32-global-search.js:21` |
| `hitHTML` | функція | `src/scripts/core/32-global-search.js:60` |
| `render` | функція | `src/scripts/core/32-global-search.js:70` |
| `open` | функція | `src/scripts/core/32-global-search.js:133` |
| `close` | функція | `src/scripts/core/32-global-search.js:140` |
| `window.flowGlobalSearch` | значення | `src/scripts/core/32-global-search.js:141` |
| `hb` | значення | `src/scripts/core/32-global-search.js:151` |

### `src/scripts/core/34-shortcuts.js` — 5 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `MAP` | обʼєкт | `src/scripts/core/34-shortcuts.js:6` |
| `typing` | функція | `src/scripts/core/34-shortcuts.js:14` |
| `ks` | значення | `src/scripts/core/34-shortcuts.js:19` |
| `sheetHTML` | функція | `src/scripts/core/34-shortcuts.js:20` |
| `sheetToggle` | функція | `src/scripts/core/34-shortcuts.js:32` |

### `src/scripts/core/35-channel.js` — 65 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `chKey` | значення | `src/scripts/core/35-channel.js:14` |
| `chTopic` | значення | `src/scripts/core/35-channel.js:15` |
| `chFeedTail` | значення | `src/scripts/core/35-channel.js:16` |
| `chOrigin` | значення | `src/scripts/core/35-channel.js:17` |
| `chMode` | значення | `src/scripts/core/35-channel.js:18` |
| `chLongPressed` | значення | `src/scripts/core/35-channel.js:20` |
| `chAiBusy` | значення | `src/scripts/core/35-channel.js:21` |
| `CH_I` | обʼєкт | `src/scripts/core/35-channel.js:23` |
| `chI` | функція | `src/scripts/core/35-channel.js:47` |
| `chToast` | функція | `src/scripts/core/35-channel.js:48` |
| `chHaptic` | функція | `src/scripts/core/35-channel.js:49` |
| `chChat` | функція | `src/scripts/core/35-channel.js:50` |
| `chBoardKey` | функція | `src/scripts/core/35-channel.js:51` |
| `chTargetBk` | функція | `src/scripts/core/35-channel.js:53` |
| `chFolders` | функція | `src/scripts/core/35-channel.js:55` |
| `chUid` | функція | `src/scripts/core/35-channel.js:57` |
| `chPlain` | функція | `src/scripts/core/35-channel.js:59` |
| `chTxt` | функція | `src/scripts/core/35-channel.js:64` |
| `chTimeOf` | функція | `src/scripts/core/35-channel.js:67` |
| `chDayLabel` | функція | `src/scripts/core/35-channel.js:77` |
| `chHM` | функція | `src/scripts/core/35-channel.js:87` |
| `chItems` | функція | `src/scripts/core/35-channel.js:90` |
| `chPhotos` | функція | `src/scripts/core/35-channel.js:97` |
| `goChat` | функція | `src/scripts/core/35-channel.js:109` |
| `goChannel` | функція | `src/scripts/core/35-channel.js:122` |
| `chBack` | функція | `src/scripts/core/35-channel.js:127` |
| `chScrollBottom` | функція | `src/scripts/core/35-channel.js:138` |
| `chFitFeed` | функція | `src/scripts/core/35-channel.js:144` |
| `renderChannel` | функція | `src/scripts/core/35-channel.js:149` |
| `chCoverApi` | функція | `src/scripts/core/35-channel.js:158` |
| `chSubText` | функція | `src/scripts/core/35-channel.js:160` |
| `chSyncSub` | функція | `src/scripts/core/35-channel.js:167` |
| `renderChCover` | функція | `src/scripts/core/35-channel.js:168` |
| `chCoverSheet` | функція | `src/scripts/core/35-channel.js:191` |
| `chMoreSheet` | функція | `src/scripts/core/35-channel.js:207` |
| `renderChChips` | функція | `src/scripts/core/35-channel.js:213` |
| `chOpenFolder` | функція | `src/scripts/core/35-channel.js:242` |
| `chFolderChipSheet` | функція | `src/scripts/core/35-channel.js:248` |
| `chAttachLongPress` | функція | `src/scripts/core/35-channel.js:260` |
| `renderChFeed` | функція | `src/scripts/core/35-channel.js:270` |
| `chAppendFeed` | функція | `src/scripts/core/35-channel.js:307` |
| `chEagerPhotos` | функція | `src/scripts/core/35-channel.js:325` |
| `chBubble` | функція | `src/scripts/core/35-channel.js:330` |
| `chAiSync` | функція | `src/scripts/core/35-channel.js:377` |
| `chAiCollect` | функція | `src/scripts/core/35-channel.js:394` |
| `chAiSummarize` | функція | `src/scripts/core/35-channel.js:420` |
| `chBindFeed` | функція | `src/scripts/core/35-channel.js:463` |
| `chJumpTo` | функція | `src/scripts/core/35-channel.js:485` |
| `chRecordSheet` | функція | `src/scripts/core/35-channel.js:497` |
| `chEditRecord` | функція | `src/scripts/core/35-channel.js:516` |
| `chCopyToFolder` | функція | `src/scripts/core/35-channel.js:537` |
| `chPickCopyTarget` | функція | `src/scripts/core/35-channel.js:544` |
| `chDeleteRecord` | функція | `src/scripts/core/35-channel.js:553` |
| `chInitComposer` | функція | `src/scripts/core/35-channel.js:562` |
| `chAutoGrow` | функція | `src/scripts/core/35-channel.js:607` |
| `chSyncSend` | функція | `src/scripts/core/35-channel.js:608` |
| `chSetMode` | функція | `src/scripts/core/35-channel.js:614` |
| `chToggleTray` | функція | `src/scripts/core/35-channel.js:620` |
| `chPushBlock` | функція | `src/scripts/core/35-channel.js:626` |
| `chSend` | функція | `src/scripts/core/35-channel.js:633` |
| `chPickFile` | функція | `src/scripts/core/35-channel.js:646` |
| `chShrink` | функція | `src/scripts/core/35-channel.js:652` |
| `chCap` | значення | `src/scripts/core/35-channel.js:664` |
| `chVoice` | функція | `src/scripts/core/35-channel.js:665` |
| `chSheet` | функція | `src/scripts/core/35-channel.js:686` |

### `src/scripts/core/36-chats.js` — 198 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `CHATS_KEY` | значення | `src/scripts/core/36-chats.js:14` |
| `INBOX_CHAT` | значення | `src/scripts/core/36-chats.js:15` |
| `CHAT_PALETTE` | масив | `src/scripts/core/36-chats.js:16` |
| `chats` | масив | `src/scripts/core/36-chats.js:17` |
| `UTABS_KEY` | значення | `src/scripts/core/36-chats.js:25` |
| `UTAB_MAX` | значення | `src/scripts/core/36-chats.js:26` |
| `userTabs` | масив | `src/scripts/core/36-chats.js:27` |
| `utDel` | обʼєкт | `src/scripts/core/36-chats.js:28` |
| `UTAB_TOMB_MS` | значення | `src/scripts/core/36-chats.js:29` |
| `utIdOk` | функція | `src/scripts/core/36-chats.js:30` |
| `UTDEL_KEY` | значення | `src/scripts/core/36-chats.js:34` |
| `parseUTabs` | функція | `src/scripts/core/36-chats.js:35` |
| `parseUTDel` | функція | `src/scripts/core/36-chats.js:45` |
| `utMerge` | функція | `src/scripts/core/36-chats.js:53` |
| `utSorted` | функція | `src/scripts/core/36-chats.js:66` |
| `utApplyOrder` | функція | `src/scripts/core/36-chats.js:72` |
| `utTogglePin` | функція | `src/scripts/core/36-chats.js:81` |
| `utCanMove` | функція | `src/scripts/core/36-chats.js:89` |
| `utMove` | функція | `src/scripts/core/36-chats.js:93` |
| `applyUTabsRaw` | функція | `src/scripts/core/36-chats.js:99` |
| `utKeepLocal` | функція | `src/scripts/core/36-chats.js:106` |
| `utSaving` | значення | `src/scripts/core/36-chats.js:110` |
| `saveUTabs` | функція | `src/scripts/core/36-chats.js:111` |
| `utById` | функція | `src/scripts/core/36-chats.js:123` |
| `itemTab` | функція | `src/scripts/core/36-chats.js:125` |
| `folderTabOf` | функція | `src/scripts/core/36-chats.js:127` |
| `HTAB_KEY` | значення | `src/scripts/core/36-chats.js:135` |
| `HTABS` | масив | `src/scripts/core/36-chats.js:136` |
| `HCHOFF_KEY` | значення | `src/scripts/core/36-chats.js:138` |
| `chatsTabOff` | значення | `src/scripts/core/36-chats.js:139` |
| `htabOk` | функція | `src/scripts/core/36-chats.js:141` |
| `HSTART_KEY` | значення | `src/scripts/core/36-chats.js:143` |
| `homeStart` | значення | `src/scripts/core/36-chats.js:144` |
| `homeTab` | значення | `src/scripts/core/36-chats.js:146` |
| `setChatsTabOff` | функція | `src/scripts/core/36-chats.js:153` |
| `setHomeStart` | функція | `src/scripts/core/36-chats.js:158` |
| `utCatchAt` | значення | `src/scripts/core/36-chats.js:164` |
| `utCatchup` | функція | `src/scripts/core/36-chats.js:165` |
| `utTrusted` | функція | `src/scripts/core/36-chats.js:171` |
| `homeUserTab` | функція | `src/scripts/core/36-chats.js:176` |
| `homeKeysForTab` | функція | `src/scripts/core/36-chats.js:178` |
| `homeChatsForTab` | функція | `src/scripts/core/36-chats.js:179` |
| `homeFolderCount` | функція | `src/scripts/core/36-chats.js:180` |
| `chatBk` | функція | `src/scripts/core/36-chats.js:182` |
| `chatById` | функція | `src/scripts/core/36-chats.js:183` |
| `chatsForFolder` | функція | `src/scripts/core/36-chats.js:184` |
| `chatFolders` | функція | `src/scripts/core/36-chats.js:186` |
| `chatUid` | функція | `src/scripts/core/36-chats.js:187` |
| `normChat` | функція | `src/scripts/core/36-chats.js:188` |
| `saveChats` | функція | `src/scripts/core/36-chats.js:194` |
| `applyChatsRaw` | функція | `src/scripts/core/36-chats.js:197` |
| `window.__chatsApplyRemote` | функція | `src/scripts/core/36-chats.js:206` |
| `chatCreate` | функція | `src/scripts/core/36-chats.js:224` |
| `createChat` | функція | `src/scripts/core/36-chats.js:237` |
| `chatRename` | функція | `src/scripts/core/36-chats.js:246` |
| `chatDelete` | функція | `src/scripts/core/36-chats.js:255` |
| `chatsRefresh` | функція | `src/scripts/core/36-chats.js:269` |
| `ensureInboxChat` | функція | `src/scripts/core/36-chats.js:276` |
| `chatsMigrateInboxOnce` | функція | `src/scripts/core/36-chats.js:292` |
| `chatLinkFolder` | функція | `src/scripts/core/36-chats.js:324` |
| `chatUnlinkFolder` | функція | `src/scripts/core/36-chats.js:334` |
| `linkableFolders` | функція | `src/scripts/core/36-chats.js:339` |
| `chatAddSheet` | функція | `src/scripts/core/36-chats.js:345` |
| `newFolderForChat` | функція | `src/scripts/core/36-chats.js:360` |
| `pickFolderForChat` | функція | `src/scripts/core/36-chats.js:372` |
| `setHomeTab` | функція | `src/scripts/core/36-chats.js:383` |
| `HTV_KEY` | значення | `src/scripts/core/36-chats.js:393` |
| `htvOk` | функція | `src/scripts/core/36-chats.js:394` |
| `htabsView` | значення | `src/scripts/core/36-chats.js:395` |
| `setHtabsView` | функція | `src/scripts/core/36-chats.js:398` |
| `htInfo` | функція | `src/scripts/core/36-chats.js:399` |
| `htOrderIds` | функція | `src/scripts/core/36-chats.js:408` |
| `renderHtDrop` | функція | `src/scripts/core/36-chats.js:412` |
| `toggleHtDrop` | функція | `src/scripts/core/36-chats.js:435` |
| `renderUserTabs` | функція | `src/scripts/core/36-chats.js:445` |
| `bindUserTab` | функція | `src/scripts/core/36-chats.js:465` |
| `newUserTab` | функція | `src/scripts/core/36-chats.js:472` |
| `userTabMenu` | функція | `src/scripts/core/36-chats.js:486` |
| `UT_SVG` | функція | `src/scripts/core/36-chats.js:506` |
| `UT_IC` | обʼєкт | `src/scripts/core/36-chats.js:507` |
| `userTabsArrange` | функція | `src/scripts/core/36-chats.js:517` |
| `utDragBind` | функція | `src/scripts/core/36-chats.js:558` |
| `deleteUserTab` | функція | `src/scripts/core/36-chats.js:583` |
| `userTabAddSheet` | функція | `src/scripts/core/36-chats.js:603` |
| `tabPickRows` | функція | `src/scripts/core/36-chats.js:621` |
| `tabLabel` | функція | `src/scripts/core/36-chats.js:626` |
| `moveFolderToTab` | функція | `src/scripts/core/36-chats.js:628` |
| `moveChatToTab` | функція | `src/scripts/core/36-chats.js:642` |
| `chatTabSheet` | функція | `src/scripts/core/36-chats.js:652` |
| `chatsHomeSync` | функція | `src/scripts/core/36-chats.js:661` |
| `chatLast` | функція | `src/scripts/core/36-chats.js:692` |
| `chatPreview` | функція | `src/scripts/core/36-chats.js:698` |
| `chatTimeLabel` | функція | `src/scripts/core/36-chats.js:707` |
| `renderChatList` | функція | `src/scripts/core/36-chats.js:714` |
| `chatMenu` | функція | `src/scripts/core/36-chats.js:743` |
| `openChatSettings` | функція | `src/scripts/core/36-chats.js:747` |
| `window.openChatSettings` | значення | `src/scripts/core/36-chats.js:792` |
| `pgFolderKey` | функція | `src/scripts/core/36-chats.js:795` |
| `renderPgLinks` | функція | `src/scripts/core/36-chats.js:796` |
| `pgMentorHTML` | функція | `src/scripts/core/36-chats.js:822` |
| `pgDiaHTML` | функція | `src/scripts/core/36-chats.js:829` |
| `pgSubStripHTML` | функція | `src/scripts/core/36-chats.js:842` |
| `pgHasSubsBlock` | функція | `src/scripts/core/36-chats.js:856` |
| `pgSubHTML` | функція | `src/scripts/core/36-chats.js:859` |
| `pgSubOpen` | функція | `src/scripts/core/36-chats.js:865` |
| `pgSubNew` | функція | `src/scripts/core/36-chats.js:866` |
| `FH_I` | обʼєкт | `src/scripts/core/36-chats.js:873` |
| `fhBridge` | функція | `src/scripts/core/36-chats.js:877` |
| `fhWalk` | функція | `src/scripts/core/36-chats.js:878` |
| `fhStats` | функція | `src/scripts/core/36-chats.js:880` |
| `fhTx` | функція | `src/scripts/core/36-chats.js:891` |
| `fhRichTx` | функція | `src/scripts/core/36-chats.js:893` |
| `fhPlain` | функція | `src/scripts/core/36-chats.js:895` |
| `fhLabel` | функція | `src/scripts/core/36-chats.js:896` |
| `fhCoverStyle` | функція | `src/scripts/core/36-chats.js:902` |
| `fhAvatar` | функція | `src/scripts/core/36-chats.js:918` |
| `fhChipsHTML` | функція | `src/scripts/core/36-chats.js:923` |
| `fhTitleHome` | функція | `src/scripts/core/36-chats.js:932` |
| `fhRender` | функція | `src/scripts/core/36-chats.js:936` |
| `FH_NOTE` | обʼєкт | `src/scripts/core/36-chats.js:976` |
| `FH_FILT` | обʼєкт | `src/scripts/core/36-chats.js:977` |
| `fhFilt` | обʼєкт | `src/scripts/core/36-chats.js:978` |
| `fhFiltKey` | функція | `src/scripts/core/36-chats.js:979` |
| `SF_LOOKS` | масив | `src/scripts/core/36-chats.js:984` |
| `sfClean` | функція | `src/scripts/core/36-chats.js:985` |
| `sfCfg` | функція | `src/scripts/core/36-chats.js:990` |
| `sfSet` | функція | `src/scripts/core/36-chats.js:991` |
| `sfKids` | функція | `src/scripts/core/36-chats.js:999` |
| `sfInfo` | функція | `src/scripts/core/36-chats.js:1006` |
| `sfIc` | функція | `src/scripts/core/36-chats.js:1011` |
| `sfHTML` | функція | `src/scripts/core/36-chats.js:1016` |
| `sfSheet` | функція | `src/scripts/core/36-chats.js:1045` |
| `fhKidsHTML` | функція | `src/scripts/core/36-chats.js:1066` |
| `fhPillsHTML` | функція | `src/scripts/core/36-chats.js:1078` |
| `fhLinksRowHTML` | функція | `src/scripts/core/36-chats.js:1088` |
| `fhBelowRender` | функція | `src/scripts/core/36-chats.js:1095` |
| `FH_SPARK` | значення | `src/scripts/core/36-chats.js:1122` |
| `fhAi` | обʼєкт | `src/scripts/core/36-chats.js:1123` |
| `fhAiHTML` | функція | `src/scripts/core/36-chats.js:1124` |
| `fhAiBind` | функція | `src/scripts/core/36-chats.js:1138` |
| `fhAiRun` | функція | `src/scripts/core/36-chats.js:1146` |
| `fhAiMove` | функція | `src/scripts/core/36-chats.js:1178` |
| `fhFilterApply` | функція | `src/scripts/core/36-chats.js:1201` |
| `fhMeltRaf` | значення | `src/scripts/core/36-chats.js:1225` |
| `fhMelt` | функція | `src/scripts/core/36-chats.js:1226` |
| `fhMeltSoon` | функція | `src/scripts/core/36-chats.js:1238` |
| `fhT` | значення | `src/scripts/core/36-chats.js:1242` |
| `fhSoon` | функція | `src/scripts/core/36-chats.js:1243` |
| `fhFlash` | функція | `src/scripts/core/36-chats.js:1247` |
| `fhStatSheet` | функція | `src/scripts/core/36-chats.js:1251` |
| `fhCoverSheet` | функція | `src/scripts/core/36-chats.js:1288` |
| `fhAddSheet` | функція | `src/scripts/core/36-chats.js:1304` |
| `pgDiaAddSheet` | функція | `src/scripts/core/36-chats.js:1320` |
| `fhLookSheet` | функція | `src/scripts/core/36-chats.js:1332` |
| `fhView` | функція | `src/scripts/core/36-chats.js:1379` |
| `fhSetView` | функція | `src/scripts/core/36-chats.js:1380` |
| `fhFind` | функція | `src/scripts/core/36-chats.js:1388` |
| `fhCommit` | функція | `src/scripts/core/36-chats.js:1395` |
| `FH_TEXTY` | обʼєкт | `src/scripts/core/36-chats.js:1398` |
| `fhRich` | функція | `src/scripts/core/36-chats.js:1399` |
| `fhTblVal` | функція | `src/scripts/core/36-chats.js:1402` |
| `FH_LOOK` | обʼєкт | `src/scripts/core/36-chats.js:1412` |
| `fhLook` | функція | `src/scripts/core/36-chats.js:1413` |
| `fhTblHTML` | функція | `src/scripts/core/36-chats.js:1418` |
| `fhPeek` | значення | `src/scripts/core/36-chats.js:1446` |
| `fhJustDone` | значення | `src/scripts/core/36-chats.js:1447` |
| `fhPeekOpen` | функція | `src/scripts/core/36-chats.js:1448` |
| `fhPeekEnd` | функція | `src/scripts/core/36-chats.js:1449` |
| `fhBubble` | функція | `src/scripts/core/36-chats.js:1454` |
| `fhChatHTML` | функція | `src/scripts/core/36-chats.js:1467` |
| `fhWallHTML` | функція | `src/scripts/core/36-chats.js:1477` |
| `fhWallSig` | значення | `src/scripts/core/36-chats.js:1483` |
| `fhApplyView` | функція | `src/scripts/core/36-chats.js:1484` |
| `fhMsgSheet` | функція | `src/scripts/core/36-chats.js:1525` |
| `fhBlockLookSheet` | функція | `src/scripts/core/36-chats.js:1555` |
| `fhCopy` | функція | `src/scripts/core/36-chats.js:1579` |
| `fhPickFolder` | функція | `src/scripts/core/36-chats.js:1581` |
| `FH_COPY_MAX` | значення | `src/scripts/core/36-chats.js:1594` |
| `window.__fhCopyToFolder` | функція | `src/scripts/core/36-chats.js:1596` |
| `fhTreeKeys` | функція | `src/scripts/core/36-chats.js:1601` |
| `fhArrLive` | функція | `src/scripts/core/36-chats.js:1614` |
| `fhMovePick` | функція | `src/scripts/core/36-chats.js:1615` |
| `fhMoveBlock` | функція | `src/scripts/core/36-chats.js:1621` |
| `window.__fhMoveToFolder` | функція | `src/scripts/core/36-chats.js:1648` |
| `window.__fhMoveToKey` | функція | `src/scripts/core/36-chats.js:1650` |
| `FH_IMG_OK` | значення | `src/scripts/core/36-chats.js:1657` |
| `fhIntDrag` | значення | `src/scripts/core/36-chats.js:1658` |
| `fhDropScr` | функція | `src/scripts/core/36-chats.js:1659` |
| `fhInField` | функція | `src/scripts/core/36-chats.js:1660` |
| `fhDropKinds` | функція | `src/scripts/core/36-chats.js:1661` |
| `fhShrinkP` | функція | `src/scripts/core/36-chats.js:1662` |
| `fhDropTake` | функція | `src/scripts/core/36-chats.js:1664` |
| `fhPickChat` | функція | `src/scripts/core/36-chats.js:1719` |
| `fhEdit` | функція | `src/scripts/core/36-chats.js:1728` |
| `pgHubData` | функція | `src/scripts/core/36-chats.js:1746` |
| `folderAddSheet` | функція | `src/scripts/core/36-chats.js:1755` |
| `pickChatForFolder` | функція | `src/scripts/core/36-chats.js:1770` |
| `chatsInit` | функція | `src/scripts/core/36-chats.js:1780` |

### `src/scripts/core/37-ai-privacy.js` — 21 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `AI_PRIV_KEY` | значення | `src/scripts/core/37-ai-privacy.js:21` |
| `AI_CONSENT_VER` | значення | `src/scripts/core/37-ai-privacy.js:22` |
| `AI_PRIV_SECTIONS` | масив | `src/scripts/core/37-ai-privacy.js:23` |
| `aiPrivMem` | значення | `src/scripts/core/37-ai-privacy.js:32` |
| `aiPrivNorm` | функція | `src/scripts/core/37-ai-privacy.js:33` |
| `aiPrivGet` | функція | `src/scripts/core/37-ai-privacy.js:38` |
| `aiPrivSet` | функція | `src/scripts/core/37-ai-privacy.js:44` |
| `aiPrivWakeCheck` | функція | `src/scripts/core/37-ai-privacy.js:51` |
| `aiPrivLoad` | функція | `src/scripts/core/37-ai-privacy.js:55` |
| `aiConsentOk` | функція | `src/scripts/core/37-ai-privacy.js:62` |
| `aiAllowed` | функція | `src/scripts/core/37-ai-privacy.js:66` |
| `aiSectionOff` | функція | `src/scripts/core/37-ai-privacy.js:67` |
| `aiSectionOffMsg` | функція | `src/scripts/core/37-ai-privacy.js:68` |
| `aiOffError` | функція | `src/scripts/core/37-ai-privacy.js:74` |
| `aiSectionError` | функція | `src/scripts/core/37-ai-privacy.js:81` |
| `aiQuietHint` | функція | `src/scripts/core/37-ai-privacy.js:90` |
| `aiPrivWhatHTML` | функція | `src/scripts/core/37-ai-privacy.js:102` |
| `aiConsentPending` | значення | `src/scripts/core/37-ai-privacy.js:122` |
| `aiConsentSheet` | функція | `src/scripts/core/37-ai-privacy.js:123` |
| `aiConsentGate` | функція | `src/scripts/core/37-ai-privacy.js:161` |
| `aiPrivacySheet` | функція | `src/scripts/core/37-ai-privacy.js:180` |

### `src/scripts/core/39-spheres.js` — 20 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `SPH_ICONS` | обʼєкт | `src/scripts/core/39-spheres.js:11` |
| `sphIcon` | функція | `src/scripts/core/39-spheres.js:21` |
| `SPH_TPL` | обʼєкт | `src/scripts/core/39-spheres.js:25` |
| `SPH_ORDER` | масив | `src/scripts/core/39-spheres.js:49` |
| `sphOn` | функція | `src/scripts/core/39-spheres.js:51` |
| `sphTpl` | функція | `src/scripts/core/39-spheres.js:53` |
| `sphKeys` | функція | `src/scripts/core/39-spheres.js:54` |
| `sphBlocks` | функція | `src/scripts/core/39-spheres.js:57` |
| `sphStreak` | функція | `src/scripts/core/39-spheres.js:63` |
| `sphWeek` | функція | `src/scripts/core/39-spheres.js:69` |
| `sphStats` | функція | `src/scripts/core/39-spheres.js:77` |
| `sphRenderList` | функція | `src/scripts/core/39-spheres.js:102` |
| `sphHomeSync` | функція | `src/scripts/core/39-spheres.js:125` |
| `sphTemplateSheet` | функція | `src/scripts/core/39-spheres.js:138` |
| `sphNewBlocks` | функція | `src/scripts/core/39-spheres.js:157` |
| `sphCreate` | функція | `src/scripts/core/39-spheres.js:161` |
| `sphConvert` | функція | `src/scripts/core/39-spheres.js:177` |
| `sphRenderHead` | функція | `src/scripts/core/39-spheres.js:190` |
| `sphForWorld` | функція | `src/scripts/core/39-spheres.js:203` |
| `spheresInit` | функція | `src/scripts/core/39-spheres.js:210` |

### `src/scripts/core/40-year-letter.js` — 29 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `YL_MON` | функція | `src/scripts/core/40-year-letter.js:10` |
| `YL_MON_G` | функція | `src/scripts/core/40-year-letter.js:11` |
| `ylMidOpen` | значення | `src/scripts/core/40-year-letter.js:12` |
| `ylLetter` | функція | `src/scripts/core/40-year-letter.js:14` |
| `ylDefaultDate` | функція | `src/scripts/core/40-year-letter.js:19` |
| `ylDate` | функція | `src/scripts/core/40-year-letter.js:20` |
| `ylDateTxt` | функція | `src/scripts/core/40-year-letter.js:21` |
| `ylMonName` | функція | `src/scripts/core/40-year-letter.js:23` |
| `ylYmAdd` | функція | `src/scripts/core/40-year-letter.js:24` |
| `ylGoalMs` | функція | `src/scripts/core/40-year-letter.js:25` |
| `ylColor` | функція | `src/scripts/core/40-year-letter.js:26` |
| `ylLit` | функція | `src/scripts/core/40-year-letter.js:28` |
| `ylSentences` | функція | `src/scripts/core/40-year-letter.js:29` |
| `ylLinked` | функція | `src/scripts/core/40-year-letter.js:31` |
| `ylLetterHtml` | функція | `src/scripts/core/40-year-letter.js:34` |
| `ylWish` | функція | `src/scripts/core/40-year-letter.js:46` |
| `ylWishCover` | функція | `src/scripts/core/40-year-letter.js:47` |
| `ylBlockHtml` | функція | `src/scripts/core/40-year-letter.js:50` |
| `ylRoadHtml` | функція | `src/scripts/core/40-year-letter.js:81` |
| `ylFindMs` | функція | `src/scripts/core/40-year-letter.js:121` |
| `ylPress` | функція | `src/scripts/core/40-year-letter.js:127` |
| `ylBind` | функція | `src/scripts/core/40-year-letter.js:135` |
| `ylAddMs` | функція | `src/scripts/core/40-year-letter.js:160` |
| `ylDraftFromOld` | функція | `src/scripts/core/40-year-letter.js:173` |
| `ylEdit` | функція | `src/scripts/core/40-year-letter.js:178` |
| `ylRead` | функція | `src/scripts/core/40-year-letter.js:220` |
| `ylPace` | функція | `src/scripts/core/40-year-letter.js:257` |
| `ylAskFlow` | функція | `src/scripts/core/40-year-letter.js:262` |
| `ylAiCtx` | функція | `src/scripts/core/40-year-letter.js:268` |

### `src/scripts/core/41-journal.js` — 50 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `JN_COLORS` | масив | `src/scripts/core/41-journal.js:14` |
| `JN_DOW` | функція | `src/scripts/core/41-journal.js:15` |
| `JN_DOW_ORDER` | масив | `src/scripts/core/41-journal.js:16` |
| `JN_MON` | функція | `src/scripts/core/41-journal.js:17` |
| `JN_CLASSES` | масив | `src/scripts/core/41-journal.js:18` |
| `JN_XP_LVL` | значення | `src/scripts/core/41-journal.js:19` |
| `jnShowArchive` | значення | `src/scripts/core/41-journal.js:20` |
| `jnEl` | функція | `src/scripts/core/41-journal.js:22` |
| `jnMoney` | функція | `src/scripts/core/41-journal.js:23` |
| `jnHm` | функція | `src/scripts/core/41-journal.js:24` |
| `jnDateTxt` | функція | `src/scripts/core/41-journal.js:25` |
| `jnHero` | функція | `src/scripts/core/41-journal.js:26` |
| `jnRole` | функція | `src/scripts/core/41-journal.js:27` |
| `jnStatus` | функція | `src/scripts/core/41-journal.js:28` |
| `jnLevels` | функція | `src/scripts/core/41-journal.js:29` |
| `jnNumOf` | функція | `src/scripts/core/41-journal.js:38` |
| `jnNumIncome` | функція | `src/scripts/core/41-journal.js:39` |
| `jnNum` | функція | `src/scripts/core/41-journal.js:40` |
| `jnRhythm` | функція | `src/scripts/core/41-journal.js:51` |
| `jnHasMeasure` | функція | `src/scripts/core/41-journal.js:59` |
| `jnPct` | функція | `src/scripts/core/41-journal.js:60` |
| `goalPct` | функція | `src/scripts/core/41-journal.js:72` |
| `jnPathTxt` | функція | `src/scripts/core/41-journal.js:78` |
| `jnNumSheet` | функція | `src/scripts/core/41-journal.js:83` |
| `jnMsSetDone` | функція | `src/scripts/core/41-journal.js:102` |
| `jnDayBlocks` | функція | `src/scripts/core/41-journal.js:105` |
| `jnBlockGoal` | функція | `src/scripts/core/41-journal.js:118` |
| `jnXP` | функція | `src/scripts/core/41-journal.js:121` |
| `jnHeroXP` | функція | `src/scripts/core/41-journal.js:129` |
| `dayInMotion` | функція | `src/scripts/core/41-journal.js:135` |
| `jnStreak` | функція | `src/scripts/core/41-journal.js:140` |
| `jnWeek` | функція | `src/scripts/core/41-journal.js:146` |
| `jnAvatar` | функція | `src/scripts/core/41-journal.js:153` |
| `jnName` | функція | `src/scripts/core/41-journal.js:159` |
| `jnFocus` | значення | `src/scripts/core/41-journal.js:167` |
| `jnMissionPhoto` | функція | `src/scripts/core/41-journal.js:172` |
| `jnMissionFocus` | функція | `src/scripts/core/41-journal.js:181` |
| `jnGoalById` | функція | `src/scripts/core/41-journal.js:185` |
| `jnFloatRender` | функція | `src/scripts/core/41-journal.js:190` |
| `jnToggleBlock` | функція | `src/scripts/core/41-journal.js:199` |
| `jnHeroSheet` | функція | `src/scripts/core/41-journal.js:215` |
| `jnOverlay` | функція | `src/scripts/core/41-journal.js:231` |
| `jnClearFuture` | функція | `src/scripts/core/41-journal.js:244` |
| `jnOtherTpls` | функція | `src/scripts/core/41-journal.js:252` |
| `jnTplDows` | функція | `src/scripts/core/41-journal.js:255` |
| `jnSyncRecur` | функція | `src/scripts/core/41-journal.js:262` |
| `jnEditor` | функція | `src/scripts/core/41-journal.js:284` |
| `jnStart` | функція | `src/scripts/core/41-journal.js:427` |
| `jnSettings` | функція | `src/scripts/core/41-journal.js:509` |
| `goJournal` | функція | `src/scripts/core/41-journal.js:527` |

### `src/scripts/core/42-day.js` — 25 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `DY_DOW` | функція | `src/scripts/core/42-day.js:8` |
| `DY_MIN_GAP` | значення | `src/scripts/core/42-day.js:9` |
| `dyGoal` | функція | `src/scripts/core/42-day.js:11` |
| `dyColor` | функція | `src/scripts/core/42-day.js:13` |
| `dyAddDays` | функція | `src/scripts/core/42-day.js:14` |
| `dyCursorStart` | функція | `src/scripts/core/42-day.js:16` |
| `dyDayEnd` | функція | `src/scripts/core/42-day.js:22` |
| `DY_HP` | значення | `src/scripts/core/42-day.js:30` |
| `dyGridScroll` | функція | `src/scripts/core/42-day.js:33` |
| `dyDayTitle` | функція | `src/scripts/core/42-day.js:35` |
| `dyBind` | функція | `src/scripts/core/42-day.js:41` |
| `dyNewId` | функція | `src/scripts/core/42-day.js:55` |
| `dyDropReminder` | функція | `src/scripts/core/42-day.js:56` |
| `dyRemove` | функція | `src/scripts/core/42-day.js:59` |
| `dyComplete` | функція | `src/scripts/core/42-day.js:71` |
| `dyMoveTo` | функція | `src/scripts/core/42-day.js:82` |
| `dyDayPicker` | функція | `src/scripts/core/42-day.js:117` |
| `dyPickDay` | функція | `src/scripts/core/42-day.js:126` |
| `dyMenu` | функція | `src/scripts/core/42-day.js:129` |
| `dyFreeSlot` | функція | `src/scripts/core/42-day.js:147` |
| `dyFromMissions` | функція | `src/scripts/core/42-day.js:154` |
| `dyWk` | обʼєкт | `src/scripts/core/42-day.js:185` |
| `dyMonday` | функція | `src/scripts/core/42-day.js:186` |
| `dyWeekFind` | функція | `src/scripts/core/42-day.js:189` |
| `dyTaskToDay` | функція | `src/scripts/core/42-day.js:196` |

### `src/scripts/core/43-month.js` — 32 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `MO_NAMES` | функція | `src/scripts/core/43-month.js:7` |
| `MO_SHORT` | функція | `src/scripts/core/43-month.js:8` |
| `MO_Q` | масив | `src/scripts/core/43-month.js:9` |
| `moShift` | функція | `src/scripts/core/43-month.js:11` |
| `moDim` | функція | `src/scripts/core/43-month.js:12` |
| `moQ` | функція | `src/scripts/core/43-month.js:13` |
| `moTitle` | функція | `src/scripts/core/43-month.js:14` |
| `moLate` | функція | `src/scripts/core/43-month.js:15` |
| `MO_CAT_COLORS` | масив | `src/scripts/core/43-month.js:18` |
| `moMoneySheet` | функція | `src/scripts/core/43-month.js:21` |
| `moMissionPage` | функція | `src/scripts/core/43-month.js:39` |
| `moPathTab` | функція | `src/scripts/core/43-month.js:68` |
| `moOwnFolder` | функція | `src/scripts/core/43-month.js:97` |
| `moBoard` | функція | `src/scripts/core/43-month.js:98` |
| `moTracker` | функція | `src/scripts/core/43-month.js:100` |
| `moNotes` | функція | `src/scripts/core/43-month.js:101` |
| `moVision` | функція | `src/scripts/core/43-month.js:102` |
| `moMarked` | функція | `src/scripts/core/43-month.js:103` |
| `MO_DAYS_N` | масив | `src/scripts/core/43-month.js:107` |
| `moRest` | функція | `src/scripts/core/43-month.js:108` |
| `moIsRest` | функція | `src/scripts/core/43-month.js:109` |
| `moRhythm` | функція | `src/scripts/core/43-month.js:114` |
| `moStreak` | функція | `src/scripts/core/43-month.js:121` |
| `moToggleMark` | функція | `src/scripts/core/43-month.js:131` |
| `moAddTracker` | функція | `src/scripts/core/43-month.js:139` |
| `moFolderTab` | функція | `src/scripts/core/43-month.js:144` |
| `moT` | функція | `src/scripts/core/43-month.js:167` |
| `moFolderCard` | функція | `src/scripts/core/43-month.js:168` |
| `moFolderBind` | функція | `src/scripts/core/43-month.js:186` |
| `moChatsTab` | функція | `src/scripts/core/43-month.js:229` |
| `moTextSheet` | функція | `src/scripts/core/43-month.js:237` |
| `moBindMission` | функція | `src/scripts/core/43-month.js:245` |

### `src/scripts/core/44-prizes.js` — 21 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `pzGoals` | функція | `src/scripts/core/44-prizes.js:8` |
| `pzEnv` | функція | `src/scripts/core/44-prizes.js:10` |
| `pzSaved` | функція | `src/scripts/core/44-prizes.js:12` |
| `pzPrice` | функція | `src/scripts/core/44-prizes.js:13` |
| `pzUnlocked` | функція | `src/scripts/core/44-prizes.js:15` |
| `pzLeftLevels` | функція | `src/scripts/core/44-prizes.js:20` |
| `pzReady` | функція | `src/scripts/core/44-prizes.js:21` |
| `pzActive` | функція | `src/scripts/core/44-prizes.js:23` |
| `pzTotal` | функція | `src/scripts/core/44-prizes.js:24` |
| `pzEmoji` | функція | `src/scripts/core/44-prizes.js:25` |
| `pzCur` | функція | `src/scripts/core/44-prizes.js:27` |
| `pzK` | функція | `src/scripts/core/44-prizes.js:28` |
| `pzCond` | функція | `src/scripts/core/44-prizes.js:29` |
| `pzMonthSaved` | функція | `src/scripts/core/44-prizes.js:36` |
| `pzScreen` | функція | `src/scripts/core/44-prizes.js:41` |
| `pzNewPrize` | функція | `src/scripts/core/44-prizes.js:67` |
| `pzJarSheet` | функція | `src/scripts/core/44-prizes.js:74` |
| `pzAmountSheet` | функція | `src/scripts/core/44-prizes.js:82` |
| `pzDeposit` | функція | `src/scripts/core/44-prizes.js:105` |
| `pzWithdraw` | функція | `src/scripts/core/44-prizes.js:119` |
| `pzCelebrate` | функція | `src/scripts/core/44-prizes.js:135` |

### `src/scripts/core/45-year.js` — 4 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `YR_MX_KEY` | значення | `src/scripts/core/45-year.js:7` |
| `yrFind` | функція | `src/scripts/core/45-year.js:12` |
| `yrMove` | функція | `src/scripts/core/45-year.js:13` |
| `yrLvMenu` | функція | `src/scripts/core/45-year.js:21` |

### `src/scripts/core/46-wallet.js` — 114 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `wlState` | обʼєкт | `src/scripts/core/46-wallet.js:8` |
| `wlYm` | функція | `src/scripts/core/46-wallet.js:9` |
| `wlMonthOps` | функція | `src/scripts/core/46-wallet.js:10` |
| `wlDayOps` | функція | `src/scripts/core/46-wallet.js:14` |
| `WL_CATS` | масив | `src/scripts/core/46-wallet.js:18` |
| `wlCatsMemo` | обʼєкт | `src/scripts/core/46-wallet.js:31` |
| `wlCatsAll` | функція | `src/scripts/core/46-wallet.js:32` |
| `wlCat` | функція | `src/scripts/core/46-wallet.js:36` |
| `wlCatName` | функція | `src/scripts/core/46-wallet.js:37` |
| `wlCatRisk` | функція | `src/scripts/core/46-wallet.js:38` |
| `wlCatKey` | функція | `src/scripts/core/46-wallet.js:40` |
| `WL_CAT_GUESS` | масив | `src/scripts/core/46-wallet.js:43` |
| `wlCatGuess` | функція | `src/scripts/core/46-wallet.js:53` |
| `wlCatTop` | функція | `src/scripts/core/46-wallet.js:57` |
| `wlCatChipsTop` | функція | `src/scripts/core/46-wallet.js:64` |
| `wlCatChips` | функція | `src/scripts/core/46-wallet.js:69` |
| `wlMonthCats` | функція | `src/scripts/core/46-wallet.js:71` |
| `wlGoal` | функція | `src/scripts/core/46-wallet.js:79` |
| `wlMissions` | функція | `src/scripts/core/46-wallet.js:80` |
| `wlMoney` | функція | `src/scripts/core/46-wallet.js:81` |
| `wlAgg` | функція | `src/scripts/core/46-wallet.js:82` |
| `wlRing` | функція | `src/scripts/core/46-wallet.js:89` |
| `wlOpRow` | функція | `src/scripts/core/46-wallet.js:90` |
| `wlRender` | функція | `src/scripts/core/46-wallet.js:98` |
| `wlDebtTotals` | функція | `src/scripts/core/46-wallet.js:132` |
| `wlDebtLineHTML` | функція | `src/scripts/core/46-wallet.js:138` |
| `wlOverviewHTML` | функція | `src/scripts/core/46-wallet.js:144` |
| `wlGoalHours` | функція | `src/scripts/core/46-wallet.js:176` |
| `wlMissionsHTML` | функція | `src/scripts/core/46-wallet.js:181` |
| `wlFoldersHTML` | функція | `src/scripts/core/46-wallet.js:197` |
| `wlFolderSheet` | функція | `src/scripts/core/46-wallet.js:208` |
| `wlAccName` | функція | `src/scripts/core/46-wallet.js:225` |
| `wlT` | функція | `src/scripts/core/46-wallet.js:226` |
| `wlMode` | функція | `src/scripts/core/46-wallet.js:227` |
| `window.wlMode` | значення | `src/scripts/core/46-wallet.js:228` |
| `wlModeSeg` | функція | `src/scripts/core/46-wallet.js:230` |
| `wlBookPick` | функція | `src/scripts/core/46-wallet.js:237` |
| `wlView` | функція | `src/scripts/core/46-wallet.js:246` |
| `wlViewSet` | функція | `src/scripts/core/46-wallet.js:248` |
| `wlViewInfo` | функція | `src/scripts/core/46-wallet.js:249` |
| `wlChipsHTML` | функція | `src/scripts/core/46-wallet.js:256` |
| `wlPlusMenu` | функція | `src/scripts/core/46-wallet.js:265` |
| `wlQuickHTML` | функція | `src/scripts/core/46-wallet.js:275` |
| `wlSettings` | функція | `src/scripts/core/46-wallet.js:287` |
| `wlExportCsv` | функція | `src/scripts/core/46-wallet.js:340` |
| `wlCanSpend` | функція | `src/scripts/core/46-wallet.js:356` |
| `wlExpectHTML` | функція | `src/scripts/core/46-wallet.js:385` |
| `wlCanTitle` | функція | `src/scripts/core/46-wallet.js:391` |
| `wlCanHow` | функція | `src/scripts/core/46-wallet.js:393` |
| `wlSimpleHTML` | функція | `src/scripts/core/46-wallet.js:396` |
| `wlSimpleBind` | функція | `src/scripts/core/46-wallet.js:425` |
| `wlMentorDigest` | функція | `src/scripts/core/46-wallet.js:456` |
| `window.wlMentorDigest` | значення | `src/scripts/core/46-wallet.js:482` |
| `WL_INS_KEY` | значення | `src/scripts/core/46-wallet.js:483` |
| `wlInsBusy` | значення | `src/scripts/core/46-wallet.js:484` |
| `wlOwner` | функція | `src/scripts/core/46-wallet.js:485` |
| `wlInsGet` | функція | `src/scripts/core/46-wallet.js:486` |
| `WL_INS_TOOL` | обʼєкт | `src/scripts/core/46-wallet.js:493` |
| `WL_INS_MODEL` | значення | `src/scripts/core/46-wallet.js:498` |
| `wlInsRun` | функція | `src/scripts/core/46-wallet.js:500` |
| `wlMentorHTML` | функція | `src/scripts/core/46-wallet.js:527` |
| `wlMentorBind` | функція | `src/scripts/core/46-wallet.js:547` |
| `wlBind` | функція | `src/scripts/core/46-wallet.js:559` |
| `WL_SRC` | обʼєкт | `src/scripts/core/46-wallet.js:603` |
| `wlSrc` | функція | `src/scripts/core/46-wallet.js:604` |
| `wlFolderName` | функція | `src/scripts/core/46-wallet.js:605` |
| `wlOpSheet` | функція | `src/scripts/core/46-wallet.js:607` |
| `wlCommit` | функція | `src/scripts/core/46-wallet.js:667` |
| `wlEnvEmptyOffer` | функція | `src/scripts/core/46-wallet.js:706` |
| `wlOpMenu` | функція | `src/scripts/core/46-wallet.js:730` |
| `wlOpEdit` | функція | `src/scripts/core/46-wallet.js:764` |
| `wlLinkedNote` | функція | `src/scripts/core/46-wallet.js:786` |
| `wlMissionSheet` | функція | `src/scripts/core/46-wallet.js:794` |
| `wlQuestCheck` | функція | `src/scripts/core/46-wallet.js:807` |
| `wlCurList` | функція | `src/scripts/core/46-wallet.js:829` |
| `wlCurSave` | функція | `src/scripts/core/46-wallet.js:834` |
| `wlPrefs` | функція | `src/scripts/core/46-wallet.js:839` |
| `wlPrefSave` | функція | `src/scripts/core/46-wallet.js:857` |
| `window.__wlPrefsApplyRemote` | функція | `src/scripts/core/46-wallet.js:861` |
| `wlRemindDue` | функція | `src/scripts/core/46-wallet.js:882` |
| `wlRemindHTML` | функція | `src/scripts/core/46-wallet.js:890` |
| `wlRemindQuiet` | функція | `src/scripts/core/46-wallet.js:894` |
| `wlRemTimer` | значення | `src/scripts/core/46-wallet.js:899` |
| `wlRemindArm` | функція | `src/scripts/core/46-wallet.js:900` |
| `wlRemindFire` | функція | `src/scripts/core/46-wallet.js:907` |
| `wlDefAcc` | функція | `src/scripts/core/46-wallet.js:918` |
| `wlPayWin` | функція | `src/scripts/core/46-wallet.js:920` |
| `wlPayWinTo` | функція | `src/scripts/core/46-wallet.js:926` |
| `curBalance` | функція | `src/scripts/core/46-wallet.js:936` |
| `wlTotalApprox` | функція | `src/scripts/core/46-wallet.js:938` |
| `bookTrusted` | функція | `src/scripts/core/46-wallet.js:942` |
| `wlBookDetailHTML` | функція | `src/scripts/core/46-wallet.js:943` |
| `wlBookAdd` | функція | `src/scripts/core/46-wallet.js:953` |
| `wlBookSheet` | функція | `src/scripts/core/46-wallet.js:966` |
| `wlAccAdd` | функція | `src/scripts/core/46-wallet.js:980` |
| `wlAccSheet` | функція | `src/scripts/core/46-wallet.js:995` |
| `wlGoalPace` | функція | `src/scripts/core/46-wallet.js:1058` |
| `wlXferSheet` | функція | `src/scripts/core/46-wallet.js:1062` |
| `wlCurAdd` | функція | `src/scripts/core/46-wallet.js:1083` |
| `wlCurSheet` | функція | `src/scripts/core/46-wallet.js:1094` |
| `wlExchange` | функція | `src/scripts/core/46-wallet.js:1115` |
| `WL_ENV_TPL` | масив | `src/scripts/core/46-wallet.js:1161` |
| `WL_ENV_COLORS` | масив | `src/scripts/core/46-wallet.js:1169` |
| `wlSpendEnvs` | функція | `src/scripts/core/46-wallet.js:1171` |
| `wlEnvPick` | функція | `src/scripts/core/46-wallet.js:1173` |
| `wlEnvStarter` | функція | `src/scripts/core/46-wallet.js:1174` |
| `wlHistKind` | значення | `src/scripts/core/46-wallet.js:1220` |
| `wlHistory` | функція | `src/scripts/core/46-wallet.js:1222` |
| `wlStartCur` | функція | `src/scripts/core/46-wallet.js:1246` |
| `wlStartEdit` | функція | `src/scripts/core/46-wallet.js:1248` |
| `wlStartAsk` | функція | `src/scripts/core/46-wallet.js:1258` |
| `wlReconcile` | функція | `src/scripts/core/46-wallet.js:1270` |
| `wlReconcileRun` | функція | `src/scripts/core/46-wallet.js:1278` |
| `wlStartSheet` | функція | `src/scripts/core/46-wallet.js:1284` |

### `src/scripts/core/47-rules.js` — 29 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `RL` | масив | `src/scripts/core/47-rules.js:8` |
| `rlDef` | функція | `src/scripts/core/47-rules.js:17` |
| `rlCfg` | функція | `src/scripts/core/47-rules.js:18` |
| `rlOn` | функція | `src/scripts/core/47-rules.js:20` |
| `rlN` | функція | `src/scripts/core/47-rules.js:21` |
| `rlUnit` | функція | `src/scripts/core/47-rules.js:22` |
| `rlT` | функція | `src/scripts/core/47-rules.js:23` |
| `rlFlow` | функція | `src/scripts/core/47-rules.js:24` |
| `rlMark` | функція | `src/scripts/core/47-rules.js:26` |
| `rlDiscipline` | функція | `src/scripts/core/47-rules.js:33` |
| `rlOffer` | функція | `src/scripts/core/47-rules.js:39` |
| `rlOnBlockDone` | функція | `src/scripts/core/47-rules.js:52` |
| `rlOnOp` | функція | `src/scripts/core/47-rules.js:89` |
| `rlSalarySheet` | функція | `src/scripts/core/47-rules.js:114` |
| `rlBook` | функція | `src/scripts/core/47-rules.js:148` |
| `rlSalaryTpl` | функція | `src/scripts/core/47-rules.js:180` |
| `rlPlan` | функція | `src/scripts/core/47-rules.js:204` |
| `rlRowCur` | функція | `src/scripts/core/47-rules.js:213` |
| `rlPlanFact` | функція | `src/scripts/core/47-rules.js:214` |
| `rlPrevYm` | функція | `src/scripts/core/47-rules.js:219` |
| `rlRecurring` | функція | `src/scripts/core/47-rules.js:222` |
| `rlForecast` | функція | `src/scripts/core/47-rules.js:223` |
| `RL_SAL_RE` | значення | `src/scripts/core/47-rules.js:234` |
| `rlPlanBindIncome` | функція | `src/scripts/core/47-rules.js:235` |
| `rlPlanOpen` | функція | `src/scripts/core/47-rules.js:243` |
| `rlPlanHTML` | функція | `src/scripts/core/47-rules.js:248` |
| `rlPlanBind` | функція | `src/scripts/core/47-rules.js:268` |
| `rlPlanEdit` | функція | `src/scripts/core/47-rules.js:277` |
| `rlPlanRowMenu` | функція | `src/scripts/core/47-rules.js:298` |

### `src/scripts/core/48-hero.js` — 41 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `HERO_CROP` | обʼєкт | `src/scripts/core/48-hero.js:20` |
| `HERO_CHEST` | обʼєкт | `src/scripts/core/48-hero.js:22` |
| `HERO_MOOD_NAME` | масив | `src/scripts/core/48-hero.js:24` |
| `HERO_REACT` | обʼєкт | `src/scripts/core/48-hero.js:28` |
| `HERO_REACT_MS` | значення | `src/scripts/core/48-hero.js:29` |
| `heroReact` | значення | `src/scripts/core/48-hero.js:30` |
| `HERO_OUTFITS` | масив | `src/scripts/core/48-hero.js:31` |
| `HERO_FONTS` | обʼєкт | `src/scripts/core/48-hero.js:32` |
| `HERO_COLORS` | масив | `src/scripts/core/48-hero.js:38` |
| `HERO_TECH` | обʼєкт | `src/scripts/core/48-hero.js:39` |
| `HERO_LOOK_DEF` | обʼєкт | `src/scripts/core/48-hero.js:40` |
| `HERO_ICON` | обʼєкт | `src/scripts/core/48-hero.js:44` |
| `HERO_NEED` | обʼєкт | `src/scripts/core/48-hero.js:55` |
| `HERO_PATCHES` | обʼєкт | `src/scripts/core/48-hero.js:61` |
| `HERO_TATS` | обʼєкт | `src/scripts/core/48-hero.js:72` |
| `HERO_PATCH_AT` | обʼєкт | `src/scripts/core/48-hero.js:77` |
| `HERO_TAT_AT` | обʼєкт | `src/scripts/core/48-hero.js:78` |
| `heroLoading` | значення | `src/scripts/core/48-hero.js:79` |
| `heroOf` | функція | `src/scripts/core/48-hero.js:81` |
| `heroReady` | функція | `src/scripts/core/48-hero.js:82` |
| `heroLookAll` | функція | `src/scripts/core/48-hero.js:86` |
| `heroLookNorm` | функція | `src/scripts/core/48-hero.js:89` |
| `heroLook` | функція | `src/scripts/core/48-hero.js:101` |
| `heroRerender` | функція | `src/scripts/core/48-hero.js:103` |
| `heroLoad` | функція | `src/scripts/core/48-hero.js:110` |
| `heroOutfitsLoad` | функція | `src/scripts/core/48-hero.js:127` |
| `heroOverBudget` | функція | `src/scripts/core/48-hero.js:138` |
| `heroReactTo` | функція | `src/scripts/core/48-hero.js:145` |
| `heroMood` | функція | `src/scripts/core/48-hero.js:157` |
| `heroChestLines` | функція | `src/scripts/core/48-hero.js:173` |
| `heroChestText` | функція | `src/scripts/core/48-hero.js:180` |
| `heroUnlocks` | функція | `src/scripts/core/48-hero.js:199` |
| `heroItemOpen` | функція | `src/scripts/core/48-hero.js:208` |
| `heroPatchSVG` | функція | `src/scripts/core/48-hero.js:209` |
| `heroTatSVG` | функція | `src/scripts/core/48-hero.js:217` |
| `heroSVG` | функція | `src/scripts/core/48-hero.js:226` |
| `heroWard` | значення | `src/scripts/core/48-hero.js:262` |
| `heroWardRedraw` | функція | `src/scripts/core/48-hero.js:263` |
| `heroWardSave` | функція | `src/scripts/core/48-hero.js:274` |
| `heroWardItem` | функція | `src/scripts/core/48-hero.js:286` |
| `heroWardrobe` | функція | `src/scripts/core/48-hero.js:294` |

### `src/scripts/core/48-widgets.js` — 114 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `WG_TYPES` | обʼєкт | `src/scripts/core/48-widgets.js:9` |
| `WG_SETTINGS` | обʼєкт | `src/scripts/core/48-widgets.js:10` |
| `wgIs` | функція | `src/scripts/core/48-widgets.js:17` |
| `wgHasSettings` | функція | `src/scripts/core/48-widgets.js:18` |
| `wgCtxFolder` | функція | `src/scripts/core/48-widgets.js:20` |
| `wgFolderMission` | функція | `src/scripts/core/48-widgets.js:21` |
| `wgMoney` | функція | `src/scripts/core/48-widgets.js:22` |
| `wgK` | функція | `src/scripts/core/48-widgets.js:23` |
| `wgDebtNet` | функція | `src/scripts/core/48-widgets.js:24` |
| `wgShape` | функція | `src/scripts/core/48-widgets.js:29` |
| `wgApply` | функція | `src/scripts/core/48-widgets.js:39` |
| `wgTile` | функція | `src/scripts/core/48-widgets.js:46` |
| `wgPageTile` | функція | `src/scripts/core/48-widgets.js:47` |
| `wgSettingsHead` | функція | `src/scripts/core/48-widgets.js:51` |
| `wgMoneyMission` | функція | `src/scripts/core/48-widgets.js:56` |
| `wgHTML` | функція | `src/scripts/core/48-widgets.js:60` |
| `wgAct` | функція | `src/scripts/core/48-widgets.js:135` |
| `wgFill` | функція | `src/scripts/core/48-widgets.js:158` |
| `wgFillPage` | функція | `src/scripts/core/48-widgets.js:173` |
| `wgWalletHTML` | функція | `src/scripts/core/48-widgets.js:178` |
| `wgHome` | функція | `src/scripts/core/48-widgets.js:180` |
| `wgRefresh` | функція | `src/scripts/core/48-widgets.js:182` |
| `WD_SZ` | обʼєкт | `src/scripts/core/48-widgets.js:190` |
| `WD_META` | обʼєкт | `src/scripts/core/48-widgets.js:191` |
| `wdCalYm` | обʼєкт | `src/scripts/core/48-widgets.js:206` |
| `wdIs` | функція | `src/scripts/core/48-widgets.js:207` |
| `wdSz` | функція | `src/scripts/core/48-widgets.js:209` |
| `wdSzOld` | функція | `src/scripts/core/48-widgets.js:210` |
| `wdPer` | функція | `src/scripts/core/48-widgets.js:211` |
| `wdOn` | функція | `src/scripts/core/48-widgets.js:212` |
| `wdOpenNew` | функція | `src/scripts/core/48-widgets.js:213` |
| `wdShape` | функція | `src/scripts/core/48-widgets.js:221` |
| `wdInit` | функція | `src/scripts/core/48-widgets.js:227` |
| `wdGoal` | функція | `src/scripts/core/48-widgets.js:233` |
| `wdNext` | функція | `src/scripts/core/48-widgets.js:239` |
| `wdDue` | функція | `src/scripts/core/48-widgets.js:246` |
| `wdDaysLeft` | функція | `src/scripts/core/48-widgets.js:251` |
| `wdFolder` | функція | `src/scripts/core/48-widgets.js:252` |
| `wdHead` | функція | `src/scripts/core/48-widgets.js:254` |
| `wdTile` | функція | `src/scripts/core/48-widgets.js:263` |
| `wdRing` | функція | `src/scripts/core/48-widgets.js:268` |
| `wdHm` | функція | `src/scripts/core/48-widgets.js:270` |
| `wdNoGoal` | функція | `src/scripts/core/48-widgets.js:272` |
| `wdLevels` | функція | `src/scripts/core/48-widgets.js:278` |
| `wdHabGrid` | функція | `src/scripts/core/48-widgets.js:285` |
| `wdWeekBars` | функція | `src/scripts/core/48-widgets.js:291` |
| `WD_LOOKS` | масив | `src/scripts/core/48-widgets.js:298` |
| `WD_PATH_N` | масив | `src/scripts/core/48-widgets.js:299` |
| `wdLook` | функція | `src/scripts/core/48-widgets.js:300` |
| `wdPathN` | функція | `src/scripts/core/48-widgets.js:301` |
| `wdTrkCal` | функція | `src/scripts/core/48-widgets.js:307` |
| `wdCalView` | функція | `src/scripts/core/48-widgets.js:310` |
| `wdTrkDup` | функція | `src/scripts/core/48-widgets.js:312` |
| `wdTrkView` | функція | `src/scripts/core/48-widgets.js:316` |
| `wdWeekGl` | функція | `src/scripts/core/48-widgets.js:319` |
| `wdFirstMark` | функція | `src/scripts/core/48-widgets.js:321` |
| `wdWeekGoal` | функція | `src/scripts/core/48-widgets.js:322` |
| `wdMarkedAll` | функція | `src/scripts/core/48-widgets.js:323` |
| `WD_PLANT` | масив | `src/scripts/core/48-widgets.js:324` |
| `wdPlantSvg` | функція | `src/scripts/core/48-widgets.js:325` |
| `wdHabLook` | функція | `src/scripts/core/48-widgets.js:334` |
| `wdCalWeek` | функція | `src/scripts/core/48-widgets.js:394` |
| `wdHTML` | функція | `src/scripts/core/48-widgets.js:398` |
| `wdPhotos` | функція | `src/scripts/core/48-widgets.js:582` |
| `WD_PH_MAX` | значення | `src/scripts/core/48-widgets.js:587` |
| `wdPhotoAdd` | функція | `src/scripts/core/48-widgets.js:589` |
| `wdPhotoGallery` | функція | `src/scripts/core/48-widgets.js:606` |
| `wdFinal` | функція | `src/scripts/core/48-widgets.js:629` |
| `wdSaveGoal` | функція | `src/scripts/core/48-widgets.js:633` |
| `wdNumTxt` | функція | `src/scripts/core/48-widgets.js:634` |
| `wdCounters` | функція | `src/scripts/core/48-widgets.js:636` |
| `wdCntPct` | функція | `src/scripts/core/48-widgets.js:644` |
| `wdFreshGoal` | функція | `src/scripts/core/48-widgets.js:646` |
| `wdCounterStep` | функція | `src/scripts/core/48-widgets.js:649` |
| `wdCounterSheet` | функція | `src/scripts/core/48-widgets.js:662` |
| `wdSaveGoalSheet` | функція | `src/scripts/core/48-widgets.js:712` |
| `wdTT` | функція | `src/scripts/core/48-widgets.js:731` |
| `wdTasksItems` | функція | `src/scripts/core/48-widgets.js:733` |
| `wdTasksBlock` | функція | `src/scripts/core/48-widgets.js:742` |
| `wdTasksHTML` | функція | `src/scripts/core/48-widgets.js:747` |
| `wdTasksAct` | функція | `src/scripts/core/48-widgets.js:773` |
| `wdTasksAddSheet` | функція | `src/scripts/core/48-widgets.js:793` |
| `wdRedraw` | функція | `src/scripts/core/48-widgets.js:810` |
| `WD_PLAN` | масив | `src/scripts/core/48-widgets.js:817` |
| `WD_GOAL` | масив | `src/scripts/core/48-widgets.js:818` |
| `WD_MONEY` | масив | `src/scripts/core/48-widgets.js:821` |
| `WD_FAMS` | масив | `src/scripts/core/48-widgets.js:822` |
| `WD_FAM_SZ` | обʼєкт | `src/scripts/core/48-widgets.js:823` |
| `wdLookKey` | функція | `src/scripts/core/48-widgets.js:824` |
| `wdFamOf` | функція | `src/scripts/core/48-widgets.js:825` |
| `wdPlanSwitch` | функція | `src/scripts/core/48-widgets.js:826` |
| `wdAct` | функція | `src/scripts/core/48-widgets.js:846` |
| `wdCfg` | функція | `src/scripts/core/48-widgets.js:879` |
| `wdPickMission` | функція | `src/scripts/core/48-widgets.js:881` |
| `TM_U` | масив | `src/scripts/core/48-widgets.js:901` |
| `TM_N` | обʼєкт | `src/scripts/core/48-widgets.js:902` |
| `TM_SH` | обʼєкт | `src/scripts/core/48-widgets.js:904` |
| `TM_MS` | обʼєкт | `src/scripts/core/48-widgets.js:905` |
| `TM_STY` | масив | `src/scripts/core/48-widgets.js:906` |
| `tmCfgOf` | функція | `src/scripts/core/48-widgets.js:907` |
| `tmAt` | функція | `src/scripts/core/48-widgets.js:914` |
| `tmAddM` | функція | `src/scripts/core/48-widgets.js:916` |
| `tmParts` | функція | `src/scripts/core/48-widgets.js:919` |
| `tmState` | функція | `src/scripts/core/48-widgets.js:933` |
| `tmDateTxt` | функція | `src/scripts/core/48-widgets.js:941` |
| `tmPad` | функція | `src/scripts/core/48-widgets.js:942` |
| `tmInner` | функція | `src/scripts/core/48-widgets.js:944` |
| `tmHTML` | функція | `src/scripts/core/48-widgets.js:973` |
| `tmTimer` | значення | `src/scripts/core/48-widgets.js:983` |
| `tmTickAll` | функція | `src/scripts/core/48-widgets.js:984` |
| `tmStart` | функція | `src/scripts/core/48-widgets.js:994` |
| `WG_OLD` | обʼєкт | `src/scripts/core/48-widgets.js:1000` |
| `wgOldScan` | функція | `src/scripts/core/48-widgets.js:1001` |
| `wgOldCleanup` | функція | `src/scripts/core/48-widgets.js:1008` |

### `src/scripts/core/49-calendar.js` — 27 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `CAL_REP` | обʼєкт | `src/scripts/core/49-calendar.js:9` |
| `calEvents` | функція | `src/scripts/core/49-calendar.js:11` |
| `calRep` | функція | `src/scripts/core/49-calendar.js:16` |
| `calDim` | функція | `src/scripts/core/49-calendar.js:17` |
| `calEvOn` | функція | `src/scripts/core/49-calendar.js:19` |
| `calEventsOn` | функція | `src/scripts/core/49-calendar.js:26` |
| `calNote` | функція | `src/scripts/core/49-calendar.js:27` |
| `calPayOn` | функція | `src/scripts/core/49-calendar.js:33` |
| `calBlocks` | функція | `src/scripts/core/49-calendar.js:41` |
| `calBlockColor` | функція | `src/scripts/core/49-calendar.js:42` |
| `calFolderName` | функція | `src/scripts/core/49-calendar.js:47` |
| `calMarks` | функція | `src/scripts/core/49-calendar.js:49` |
| `calDaySheet` | функція | `src/scripts/core/49-calendar.js:55` |
| `calSaveOpenNote` | функція | `src/scripts/core/49-calendar.js:91` |
| `calNoteSave` | функція | `src/scripts/core/49-calendar.js:92` |
| `calEventSheet` | функція | `src/scripts/core/49-calendar.js:102` |
| `calMonthGridHTML` | функція | `src/scripts/core/49-calendar.js:142` |
| `subList` | функція | `src/scripts/core/49-calendar.js:155` |
| `subCount` | функція | `src/scripts/core/49-calendar.js:156` |
| `subBadge` | функція | `src/scripts/core/49-calendar.js:157` |
| `subFind` | функція | `src/scripts/core/49-calendar.js:159` |
| `subAfter` | функція | `src/scripts/core/49-calendar.js:165` |
| `subToggle` | функція | `src/scripts/core/49-calendar.js:167` |
| `subSheet` | функція | `src/scripts/core/49-calendar.js:186` |
| `plIcsText` | функція | `src/scripts/core/49-calendar.js:235` |
| `plIcsOpen` | функція | `src/scripts/core/49-calendar.js:249` |
| `window.plIcsText` | значення | `src/scripts/core/49-calendar.js:258` |

### `src/scripts/core/49-finlit.js` — 15 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `flCushionEnv` | функція | `src/scripts/core/49-finlit.js:19` |
| `flMonthAgg` | функція | `src/scripts/core/49-finlit.js:20` |
| `flPrevYm` | функція | `src/scripts/core/49-finlit.js:21` |
| `flAvgSpend` | функція | `src/scripts/core/49-finlit.js:23` |
| `flOnIncome` | функція | `src/scripts/core/49-finlit.js:26` |
| `flBigSum` | функція | `src/scripts/core/49-finlit.js:49` |
| `flH24` | функція | `src/scripts/core/49-finlit.js:64` |
| `FL_NEEDS` | значення | `src/scripts/core/49-finlit.js:83` |
| `FL_SAVE` | значення | `src/scripts/core/49-finlit.js:84` |
| `fl503020` | функція | `src/scripts/core/49-finlit.js:85` |
| `flApply503020` | функція | `src/scripts/core/49-finlit.js:94` |
| `FL_LESSONS` | масив | `src/scripts/core/49-finlit.js:100` |
| `flCushionHTML` | функція | `src/scripts/core/49-finlit.js:108` |
| `flSchoolHTML` | функція | `src/scripts/core/49-finlit.js:116` |
| `flSchoolBind` | функція | `src/scripts/core/49-finlit.js:121` |

### `src/scripts/core/50-quickadd.js` — 5 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `qaNum` | функція | `src/scripts/core/50-quickadd.js:11` |
| `qaParse` | функція | `src/scripts/core/50-quickadd.js:18` |
| `qaClearUrl` | функція | `src/scripts/core/50-quickadd.js:26` |
| `qaRun` | функція | `src/scripts/core/50-quickadd.js:30` |
| `qaGuide` | функція | `src/scripts/core/50-quickadd.js:50` |

### `src/scripts/core/51-money-reset.js` — 16 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `wkMoneyInfo` | функція | `src/scripts/core/51-money-reset.js:12` |
| `wkExpectedMain` | функція | `src/scripts/core/51-money-reset.js:32` |
| `wkPlanRowHTML` | функція | `src/scripts/core/51-money-reset.js:39` |
| `wkPlanBind` | функція | `src/scripts/core/51-money-reset.js:44` |
| `finResetScan` | функція | `src/scripts/core/51-money-reset.js:47` |
| `finResetReady` | функція | `src/scripts/core/51-money-reset.js:54` |
| `finResetAll` | функція | `src/scripts/core/51-money-reset.js:59` |
| `FIN_TOMB_KINDS` | масив | `src/scripts/core/51-money-reset.js:96` |
| `window.finTombReset` | функція | `src/scripts/core/51-money-reset.js:98` |
| `finTombNorm` | функція | `src/scripts/core/51-money-reset.js:100` |
| `finTombGet` | функція | `src/scripts/core/51-money-reset.js:105` |
| `finTombHas` | функція | `src/scripts/core/51-money-reset.js:106` |
| `finTombApply` | функція | `src/scripts/core/51-money-reset.js:111` |
| `finTombLoad` | функція | `src/scripts/core/51-money-reset.js:121` |
| `finTombAdd` | функція | `src/scripts/core/51-money-reset.js:128` |
| `finTombMarkSal` | функція | `src/scripts/core/51-money-reset.js:142` |

### `src/scripts/core/52-fresh-start.js` — 32 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `FS_KEY` | значення | `src/scripts/core/52-fresh-start.js:13` |
| `fsGet` | функція | `src/scripts/core/52-fresh-start.js:14` |
| `fsSet` | функція | `src/scripts/core/52-fresh-start.js:16` |
| `fsClear` | функція | `src/scripts/core/52-fresh-start.js:18` |
| `fsCatchAt` | значення | `src/scripts/core/52-fresh-start.js:19` |
| `fsCatchup` | функція | `src/scripts/core/52-fresh-start.js:20` |
| `fsTrusted` | функція | `src/scripts/core/52-fresh-start.js:24` |
| `fsBusy` | функція | `src/scripts/core/52-fresh-start.js:28` |
| `fsStartOp` | функція | `src/scripts/core/52-fresh-start.js:30` |
| `fsWalletEmpty` | функція | `src/scripts/core/52-fresh-start.js:32` |
| `fsActive` | функція | `src/scripts/core/52-fresh-start.js:34` |
| `fsStep` | функція | `src/scripts/core/52-fresh-start.js:35` |
| `FS_STEPS` | масив | `src/scripts/core/52-fresh-start.js:36` |
| `fsNum` | функція | `src/scripts/core/52-fresh-start.js:37` |
| `fsHead` | функція | `src/scripts/core/52-fresh-start.js:38` |
| `fsGo` | функція | `src/scripts/core/52-fresh-start.js:40` |
| `wlStartHTML` | функція | `src/scripts/core/52-fresh-start.js:43` |
| `wlStartBind` | функція | `src/scripts/core/52-fresh-start.js:53` |
| `fsCurAsked` | значення | `src/scripts/core/52-fresh-start.js:61` |
| `fsNeedCur` | функція | `src/scripts/core/52-fresh-start.js:62` |
| `fsStep0` | функція | `src/scripts/core/52-fresh-start.js:63` |
| `fsStep1` | функція | `src/scripts/core/52-fresh-start.js:78` |
| `fsMainEnvs` | функція | `src/scripts/core/52-fresh-start.js:101` |
| `fsStep2` | функція | `src/scripts/core/52-fresh-start.js:102` |
| `fsSplitPlan` | функція | `src/scripts/core/52-fresh-start.js:114` |
| `fsSplit` | функція | `src/scripts/core/52-fresh-start.js:120` |
| `fsStep3` | функція | `src/scripts/core/52-fresh-start.js:139` |
| `fsPlanRows` | функція | `src/scripts/core/52-fresh-start.js:176` |
| `fsStep4` | функція | `src/scripts/core/52-fresh-start.js:184` |
| `fsDays` | функція | `src/scripts/core/52-fresh-start.js:217` |
| `fsTodayHTML` | функція | `src/scripts/core/52-fresh-start.js:222` |
| `fsTodayBind` | функція | `src/scripts/core/52-fresh-start.js:231` |

### `src/scripts/core/53-starter.js` — 22 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `ST_KEY` | значення | `src/scripts/core/53-starter.js:14` |
| `stLang` | функція | `src/scripts/core/53-starter.js:19` |
| `stL` | функція | `src/scripts/core/53-starter.js:20` |
| `ST_T` | обʼєкт | `src/scripts/core/53-starter.js:21` |
| `stT` | функція | `src/scripts/core/53-starter.js:35` |
| `ST_WISHES` | масив | `src/scripts/core/53-starter.js:36` |
| `ST_FOLDERS` | масив | `src/scripts/core/53-starter.js:44` |
| `stLoading` | значення | `src/scripts/core/53-starter.js:50` |
| `stOff` | функція | `src/scripts/core/53-starter.js:51` |
| `stTrusted` | функція | `src/scripts/core/53-starter.js:52` |
| `stEmpty` | функція | `src/scripts/core/53-starter.js:58` |
| `starterActive` | функція | `src/scripts/core/53-starter.js:62` |
| `stImg` | функція | `src/scripts/core/53-starter.js:63` |
| `stLoad` | функція | `src/scripts/core/53-starter.js:64` |
| `stBg` | функція | `src/scripts/core/53-starter.js:73` |
| `stHeroOff` | функція | `src/scripts/core/53-starter.js:76` |
| `stHero` | функція | `src/scripts/core/53-starter.js:81` |
| `starterRender` | функція | `src/scripts/core/53-starter.js:98` |
| `stRefresh` | функція | `src/scripts/core/53-starter.js:120` |
| `stPick` | функція | `src/scripts/core/53-starter.js:128` |
| `stPut` | функція | `src/scripts/core/53-starter.js:152` |
| `stMakeOwn` | функція | `src/scripts/core/53-starter.js:156` |

### `src/scripts/core/54-intro.js` — 13 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `IN_KEY` | значення | `src/scripts/core/54-intro.js:12` |
| `inShownNow` | значення | `src/scripts/core/54-intro.js:13` |
| `inSeen` | функція | `src/scripts/core/54-intro.js:14` |
| `inMark` | функція | `src/scripts/core/54-intro.js:15` |
| `introMaybe` | функція | `src/scripts/core/54-intro.js:17` |
| `IN_T` | обʼєкт | `src/scripts/core/54-intro.js:23` |
| `inT` | функція | `src/scripts/core/54-intro.js:55` |
| `inPh` | функція | `src/scripts/core/54-intro.js:56` |
| `inTime` | масив | `src/scripts/core/54-intro.js:57` |
| `inSlides` | функція | `src/scripts/core/54-intro.js:58` |
| `inOpen` | функція | `src/scripts/core/54-intro.js:87` |
| `introRefresh` | функція | `src/scripts/core/54-intro.js:122` |
| `window.introOpen` | функція | `src/scripts/core/54-intro.js:131` |

### `src/scripts/core/54-links.js` — 61 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `LK_W` | обʼєкт | `src/scripts/core/54-links.js:7` |
| `lkGoalFolder` | функція | `src/scripts/core/54-links.js:11` |
| `inFolderOp` | функція | `src/scripts/core/54-links.js:12` |
| `inFolderBlock` | функція | `src/scripts/core/54-links.js:13` |
| `lkKey` | функція | `src/scripts/core/54-links.js:15` |
| `lkBoard` | функція | `src/scripts/core/54-links.js:16` |
| `lkWboard` | функція | `src/scripts/core/54-links.js:17` |
| `lkShown` | функція | `src/scripts/core/54-links.js:18` |
| `LK_I` | обʼєкт | `src/scripts/core/54-links.js:27` |
| `lkI` | функція | `src/scripts/core/54-links.js:40` |
| `lkData` | функція | `src/scripts/core/54-links.js:43` |
| `lkNet` | функція | `src/scripts/core/54-links.js:65` |
| `lkDay` | функція | `src/scripts/core/54-links.js:66` |
| `lkHours` | функція | `src/scripts/core/54-links.js:67` |
| `lkPillsHTML` | функція | `src/scripts/core/54-links.js:70` |
| `abSt` | обʼєкт | `src/scripts/core/54-links.js:81` |
| `abOnPage` | функція | `src/scripts/core/54-links.js:82` |
| `abAsideOn` | функція | `src/scripts/core/54-links.js:83` |
| `abRow` | функція | `src/scripts/core/54-links.js:84` |
| `abSw` | функція | `src/scripts/core/54-links.js:85` |
| `abSec` | функція | `src/scripts/core/54-links.js:86` |
| `abLinksHTML` | функція | `src/scripts/core/54-links.js:90` |
| `abLookHTML` | функція | `src/scripts/core/54-links.js:128` |
| `abPropsSub` | функція | `src/scripts/core/54-links.js:132` |
| `abPropsHTML` | функція | `src/scripts/core/54-links.js:141` |
| `abHTML` | функція | `src/scripts/core/54-links.js:159` |
| `lkRefresh` | функція | `src/scripts/core/54-links.js:168` |
| `lkOpen` | функція | `src/scripts/core/54-links.js:174` |
| `lkPickMission` | функція | `src/scripts/core/54-links.js:184` |
| `lkToggle` | функція | `src/scripts/core/54-links.js:199` |
| `AB_ATTR` | масив | `src/scripts/core/54-links.js:216` |
| `abSel` | функція | `src/scripts/core/54-links.js:218` |
| `abPaint` | функція | `src/scripts/core/54-links.js:219` |
| `abBind` | функція | `src/scripts/core/54-links.js:225` |
| `abProp` | функція | `src/scripts/core/54-links.js:240` |
| `abBack` | функція | `src/scripts/core/54-links.js:253` |
| `abForget` | функція | `src/scripts/core/54-links.js:259` |
| `abSheet` | функція | `src/scripts/core/54-links.js:260` |
| `abOpen` | функція | `src/scripts/core/54-links.js:265` |
| `abToggle` | функція | `src/scripts/core/54-links.js:274` |
| `abClose` | функція | `src/scripts/core/54-links.js:278` |
| `abSync` | функція | `src/scripts/core/54-links.js:285` |
| `lkSig` | значення | `src/scripts/core/54-links.js:295` |
| `lkWatch` | функція | `src/scripts/core/54-links.js:296` |
| `abT` | значення | `src/scripts/core/54-links.js:304` |
| `abSoon` | функція | `src/scripts/core/54-links.js:305` |
| `lkSheet` | функція | `src/scripts/core/54-links.js:306` |
| `lkAsideSync` | функція | `src/scripts/core/54-links.js:309` |
| `lkView` | обʼєкт | `src/scripts/core/54-links.js:330` |
| `lkFeedItems` | функція | `src/scripts/core/54-links.js:331` |
| `txtPlain` | функція | `src/scripts/core/54-links.js:349` |
| `lkFeedHTML` | функція | `src/scripts/core/54-links.js:350` |
| `lkViewApply` | функція | `src/scripts/core/54-links.js:359` |
| `dsbOpen` | значення | `src/scripts/core/54-links.js:373` |
| `dsbTreeHidden` | значення | `src/scripts/core/54-links.js:375` |
| `dsbTreeHTML` | функція | `src/scripts/core/54-links.js:376` |
| `dsbTreeSync` | функція | `src/scripts/core/54-links.js:395` |
| `dsbDragKey` | значення | `src/scripts/core/54-links.js:424` |
| `dsbCanDrop` | функція | `src/scripts/core/54-links.js:425` |
| `dsbMove` | функція | `src/scripts/core/54-links.js:432` |
| `dsbDragBind` | функція | `src/scripts/core/54-links.js:438` |

### `src/scripts/core/55-focus.js` — 45 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `FC_RUN_KEY` | значення | `src/scripts/core/55-focus.js:15` |
| `fcLang` | функція | `src/scripts/core/55-focus.js:16` |
| `FC_T` | обʼєкт | `src/scripts/core/55-focus.js:17` |
| `fcT` | функція | `src/scripts/core/55-focus.js:45` |
| `fcIdx` | значення | `src/scripts/core/55-focus.js:46` |
| `fcReady` | функція | `src/scripts/core/55-focus.js:49` |
| `fcRun` | функція | `src/scripts/core/55-focus.js:51` |
| `fcRunSet` | функція | `src/scripts/core/55-focus.js:52` |
| `fcLeft` | функція | `src/scripts/core/55-focus.js:53` |
| `fcNowDec` | функція | `src/scripts/core/55-focus.js:54` |
| `fcCands` | функція | `src/scripts/core/55-focus.js:57` |
| `fcHadToday` | функція | `src/scripts/core/55-focus.js:76` |
| `fcMakeBlock` | функція | `src/scripts/core/55-focus.js:79` |
| `fcStepBlock` | функція | `src/scripts/core/55-focus.js:89` |
| `fcDone` | функція | `src/scripts/core/55-focus.js:94` |
| `fcStart` | функція | `src/scripts/core/55-focus.js:103` |
| `fcBeep` | функція | `src/scripts/core/55-focus.js:110` |
| `fcStartTimer` | функція | `src/scripts/core/55-focus.js:116` |
| `fcStopTimer` | функція | `src/scripts/core/55-focus.js:122` |
| `fcFinish` | функція | `src/scripts/core/55-focus.js:130` |
| `fcLoop` | функція | `src/scripts/core/55-focus.js:140` |
| `fcMMSS` | функція | `src/scripts/core/55-focus.js:151` |
| `fcPaintTime` | функція | `src/scripts/core/55-focus.js:152` |
| `fcBoardTasks` | функція | `src/scripts/core/55-focus.js:159` |
| `fcHint` | функція | `src/scripts/core/55-focus.js:167` |
| `fcFeed` | функція | `src/scripts/core/55-focus.js:175` |
| `fcSeen` | функція | `src/scripts/core/55-focus.js:187` |
| `fcMarkSeen` | функція | `src/scripts/core/55-focus.js:188` |
| `fcUnseen` | функція | `src/scripts/core/55-focus.js:192` |
| `fcBadge` | функція | `src/scripts/core/55-focus.js:198` |
| `fcMate` | функція | `src/scripts/core/55-focus.js:209` |
| `fcFeedHTML` | функція | `src/scripts/core/55-focus.js:214` |
| `fcCapHTML` | функція | `src/scripts/core/55-focus.js:226` |
| `fcGameHTML` | функція | `src/scripts/core/55-focus.js:233` |
| `fcSaveThought` | функція | `src/scripts/core/55-focus.js:237` |
| `fcDurHTML` | функція | `src/scripts/core/55-focus.js:251` |
| `FC_NWH` | значення | `src/scripts/core/55-focus.js:255` |
| `fcBodyHTML` | функція | `src/scripts/core/55-focus.js:256` |
| `fcRender` | функція | `src/scripts/core/55-focus.js:299` |
| `fcFeedAct` | функція | `src/scripts/core/55-focus.js:341` |
| `fcClose` | функція | `src/scripts/core/55-focus.js:365` |
| `fcKey` | функція | `src/scripts/core/55-focus.js:371` |
| `FC_ICO` | значення | `src/scripts/core/55-focus.js:381` |
| `openFocus` | функція | `src/scripts/core/55-focus.js:382` |
| `window.openFocus` | значення | `src/scripts/core/55-focus.js:400` |

### `src/scripts/core/57-core.js` — 17 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `CORE_VERSION` | значення | `src/scripts/core/57-core.js:18` |
| `coreReady` | функція | `src/scripts/core/57-core.js:19` |
| `corePart` | функція | `src/scripts/core/57-core.js:20` |
| `coreEnvSaved` | функція | `src/scripts/core/57-core.js:24` |
| `coreMoney` | функція | `src/scripts/core/57-core.js:28` |
| `coreGoals` | функція | `src/scripts/core/57-core.js:39` |
| `coreDay` | функція | `src/scripts/core/57-core.js:50` |
| `coreWeek` | функція | `src/scripts/core/57-core.js:55` |
| `coreDiary` | функція | `src/scripts/core/57-core.js:62` |
| `coreNotes` | функція | `src/scripts/core/57-core.js:66` |
| `coreGoalLinks` | функція | `src/scripts/core/57-core.js:75` |
| `graph` | функція | `src/scripts/core/57-core.js:94` |
| `snapshot` | функція | `src/scripts/core/57-core.js:103` |
| `window.Core` | обʼєкт | `src/scripts/core/57-core.js:115` |
| `PREFS` | масив | `src/scripts/core/57-core.js:125` |
| `prefFind` | функція | `src/scripts/core/57-core.js:172` |
| `prefRead` | функція | `src/scripts/core/57-core.js:174` |

### `src/scripts/core/57-my-plan.js` — 34 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `MR_QN` | масив | `src/scripts/core/57-my-plan.js:11` |
| `mrQuarters` | функція | `src/scripts/core/57-my-plan.js:14` |
| `mrActive` | функція | `src/scripts/core/57-my-plan.js:19` |
| `mrLvIn` | функція | `src/scripts/core/57-my-plan.js:23` |
| `mrEn` | функція | `src/scripts/core/57-my-plan.js:25` |
| `mrT` | функція | `src/scripts/core/57-my-plan.js:26` |
| `mrFar` | функція | `src/scripts/core/57-my-plan.js:28` |
| `mrDate` | функція | `src/scripts/core/57-my-plan.js:30` |
| `mrMonth` | функція | `src/scripts/core/57-my-plan.js:37` |
| `mrFinish` | функція | `src/scripts/core/57-my-plan.js:44` |
| `mrUntil` | функція | `src/scripts/core/57-my-plan.js:49` |
| `mrMoneySum` | функція | `src/scripts/core/57-my-plan.js:66` |
| `mrEnv` | функція | `src/scripts/core/57-my-plan.js:68` |
| `mrSaved` | функція | `src/scripts/core/57-my-plan.js:72` |
| `mrK` | функція | `src/scripts/core/57-my-plan.js:73` |
| `mrDueOk` | функція | `src/scripts/core/57-my-plan.js:74` |
| `mrDueDs` | функція | `src/scripts/core/57-my-plan.js:76` |
| `mrDaysLeft` | функція | `src/scripts/core/57-my-plan.js:81` |
| `mrPerMonth` | функція | `src/scripts/core/57-my-plan.js:83` |
| `mrWishesOf` | функція | `src/scripts/core/57-my-plan.js:88` |
| `mrUnlinkWishes` | функція | `src/scripts/core/57-my-plan.js:90` |
| `mrWishImg` | функція | `src/scripts/core/57-my-plan.js:95` |
| `mrGoalHTML` | функція | `src/scripts/core/57-my-plan.js:97` |
| `mrPickFolder` | функція | `src/scripts/core/57-my-plan.js:141` |
| `mrGoalPage` | функція | `src/scripts/core/57-my-plan.js:149` |
| `mrWhySheet` | функція | `src/scripts/core/57-my-plan.js:184` |
| `mrDueSheet` | функція | `src/scripts/core/57-my-plan.js:198` |
| `mrSumSheet` | функція | `src/scripts/core/57-my-plan.js:207` |
| `mrMoveSheet` | функція | `src/scripts/core/57-my-plan.js:228` |
| `mrDeposit` | функція | `src/scripts/core/57-my-plan.js:253` |
| `mrAddStep` | функція | `src/scripts/core/57-my-plan.js:267` |
| `mrAddPhoto` | функція | `src/scripts/core/57-my-plan.js:282` |
| `mrLinkWish` | функція | `src/scripts/core/57-my-plan.js:307` |
| `mrNewGoal` | функція | `src/scripts/core/57-my-plan.js:324` |

### `src/scripts/core/58-moods.js` — 41 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `MOODS_KEY` | значення | `src/scripts/core/58-moods.js:12` |
| `MOODS` | обʼєкт | `src/scripts/core/58-moods.js:13` |
| `mdLang` | функція | `src/scripts/core/58-moods.js:15` |
| `MD_T` | обʼєкт | `src/scripts/core/58-moods.js:16` |
| `mdT` | функція | `src/scripts/core/58-moods.js:50` |
| `MD_ICONS` | масив | `src/scripts/core/58-moods.js:51` |
| `MD_COLORS` | масив | `src/scripts/core/58-moods.js:52` |
| `MD_SLOTS` | масив | `src/scripts/core/58-moods.js:53` |
| `mdSel` | значення | `src/scripts/core/58-moods.js:54` |
| `mdF` | значення | `src/scripts/core/58-moods.js:55` |
| `mdListId` | значення | `src/scripts/core/58-moods.js:56` |
| `mdClean` | функція | `src/scripts/core/58-moods.js:59` |
| `loadMoods` | функція | `src/scripts/core/58-moods.js:73` |
| `window.loadMoods` | значення | `src/scripts/core/58-moods.js:78` |
| `saveMoods` | функція | `src/scripts/core/58-moods.js:79` |
| `moodGet` | функція | `src/scripts/core/58-moods.js:80` |
| `moodDaysOf` | функція | `src/scripts/core/58-moods.js:81` |
| `moodStepsOf` | функція | `src/scripts/core/58-moods.js:82` |
| `moodSetSteps` | функція | `src/scripts/core/58-moods.js:83` |
| `moodName` | функція | `src/scripts/core/58-moods.js:84` |
| `moodAll` | функція | `src/scripts/core/58-moods.js:86` |
| `mdNewStepId` | функція | `src/scripts/core/58-moods.js:91` |
| `moodTemplates` | функція | `src/scripts/core/58-moods.js:92` |
| `mdSlotNow` | функція | `src/scripts/core/58-moods.js:101` |
| `moodStat` | функція | `src/scripts/core/58-moods.js:103` |
| `moodCurrent` | функція | `src/scripts/core/58-moods.js:109` |
| `moodsBlockHTML` | функція | `src/scripts/core/58-moods.js:118` |
| `moodsBlockBind` | функція | `src/scripts/core/58-moods.js:145` |
| `mdRerender` | функція | `src/scripts/core/58-moods.js:153` |
| `mdTaTimer` | значення | `src/scripts/core/58-moods.js:156` |
| `moodFocus` | функція | `src/scripts/core/58-moods.js:157` |
| `mdTaFlush` | функція | `src/scripts/core/58-moods.js:171` |
| `mdFocusClose` | функція | `src/scripts/core/58-moods.js:177` |
| `mdFocusRender` | функція | `src/scripts/core/58-moods.js:184` |
| `moodFocusRerender` | функція | `src/scripts/core/58-moods.js:240` |
| `moodListSheet` | функція | `src/scripts/core/58-moods.js:247` |
| `moodMenu` | функція | `src/scripts/core/58-moods.js:264` |
| `moodSetBook` | функція | `src/scripts/core/58-moods.js:279` |
| `moodBookPick` | функція | `src/scripts/core/58-moods.js:285` |
| `moodToDiary` | функція | `src/scripts/core/58-moods.js:297` |
| `moodSheet` | функція | `src/scripts/core/58-moods.js:310` |

### `src/scripts/core/60-core-actions.js` — 88 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `caLang` | функція | `src/scripts/core/60-core-actions.js:16` |
| `CA_T` | обʼєкт | `src/scripts/core/60-core-actions.js:17` |
| `caT` | функція | `src/scripts/core/60-core-actions.js:91` |
| `caReady` | функція | `src/scripts/core/60-core-actions.js:92` |
| `caStr` | функція | `src/scripts/core/60-core-actions.js:93` |
| `caAmt` | функція | `src/scripts/core/60-core-actions.js:94` |
| `caGoal` | функція | `src/scripts/core/60-core-actions.js:95` |
| `caPick` | функція | `src/scripts/core/60-core-actions.js:98` |
| `caOne` | функція | `src/scripts/core/60-core-actions.js:104` |
| `caFresh` | функція | `src/scripts/core/60-core-actions.js:105` |
| `ACTIONS` | обʼєкт | `src/scripts/core/60-core-actions.js:108` |
| `caMoney` | функція | `src/scripts/core/60-core-actions.js:109` |
| `caCatList` | функція | `src/scripts/core/60-core-actions.js:182` |
| `caRnd` | функція | `src/scripts/core/60-core-actions.js:267` |
| `caFlowTxt` | функція | `src/scripts/core/60-core-actions.js:269` |
| `caMonth` | функція | `src/scripts/core/60-core-actions.js:273` |
| `caGoalsFresh` | функція | `src/scripts/core/60-core-actions.js:274` |
| `caHasMain` | функція | `src/scripts/core/60-core-actions.js:278` |
| `BA_MAX` | значення | `src/scripts/core/60-core-actions.js:435` |
| `BA_TEXT` | обʼєкт | `src/scripts/core/60-core-actions.js:438` |
| `baWboard` | функція | `src/scripts/core/60-core-actions.js:439` |
| `baHasSubs` | функція | `src/scripts/core/60-core-actions.js:440` |
| `baFresh` | функція | `src/scripts/core/60-core-actions.js:441` |
| `BA_FIELDS` | обʼєкт | `src/scripts/core/60-core-actions.js:451` |
| `BA_KID` | обʼєкт | `src/scripts/core/60-core-actions.js:456` |
| `BA_TY` | масив | `src/scripts/core/60-core-actions.js:457` |
| `BA_URL` | значення | `src/scripts/core/60-core-actions.js:458` |
| `baExtra` | функція | `src/scripts/core/60-core-actions.js:459` |
| `baApply` | функція | `src/scripts/core/60-core-actions.js:512` |
| `CE_TXT` | обʼєкт | `src/scripts/core/60-core-actions.js:613` |
| `ceOwn` | функція | `src/scripts/core/60-core-actions.js:614` |
| `ceFolder` | функція | `src/scripts/core/60-core-actions.js:615` |
| `ceFName` | функція | `src/scripts/core/60-core-actions.js:616` |
| `ceFind` | функція | `src/scripts/core/60-core-actions.js:618` |
| `ceArr` | функція | `src/scripts/core/60-core-actions.js:632` |
| `ceLabel` | функція | `src/scripts/core/60-core-actions.js:636` |
| `ceReady` | функція | `src/scripts/core/60-core-actions.js:638` |
| `ceSave` | функція | `src/scripts/core/60-core-actions.js:639` |
| `TB_STATUS` | масив | `src/scripts/core/60-core-actions.js:752` |
| `ceCell` | функція | `src/scripts/core/60-core-actions.js:756` |
| `ceTable` | функція | `src/scripts/core/60-core-actions.js:768` |
| `TB_TYS` | масив | `src/scripts/core/60-core-actions.js:846` |
| `ceKids` | функція | `src/scripts/core/60-core-actions.js:944` |
| `ceUnder` | функція | `src/scripts/core/60-core-actions.js:945` |
| `caL` | функція | `src/scripts/core/60-core-actions.js:989` |
| `caPos` | функція | `src/scripts/core/60-core-actions.js:990` |
| `caYm` | функція | `src/scripts/core/60-core-actions.js:991` |
| `caDs` | функція | `src/scripts/core/60-core-actions.js:992` |
| `caSid` | функція | `src/scripts/core/60-core-actions.js:993` |
| `caShift` | функція | `src/scripts/core/60-core-actions.js:995` |
| `caPlanFresh` | функція | `src/scripts/core/60-core-actions.js:996` |
| `caListRemove` | функція | `src/scripts/core/60-core-actions.js:1043` |
| `caOpLocked` | функція | `src/scripts/core/60-core-actions.js:1123` |
| `ceSibs` | функція | `src/scripts/core/60-core-actions.js:1201` |
| `caBEnd` | функція | `src/scripts/core/60-core-actions.js:1314` |
| `caHour` | функція | `src/scripts/core/60-core-actions.js:1315` |
| `caHM` | функція | `src/scripts/core/60-core-actions.js:1316` |
| `caBusy` | функція | `src/scripts/core/60-core-actions.js:1319` |
| `caBusyWhy` | функція | `src/scripts/core/60-core-actions.js:1320` |
| `caDayOk` | функція | `src/scripts/core/60-core-actions.js:1321` |
| `caConflict` | функція | `src/scripts/core/60-core-actions.js:1325` |
| `caMark` | функція | `src/scripts/core/60-core-actions.js:1339` |
| `caUnmark` | функція | `src/scripts/core/60-core-actions.js:1349` |
| `caPlanFind` | функція | `src/scripts/core/60-core-actions.js:1357` |
| `caRemind` | функція | `src/scripts/core/60-core-actions.js:1366` |
| `caRelDays` | значення | `src/scripts/core/60-core-actions.js:1604` |
| `caRelCut` | функція | `src/scripts/core/60-core-actions.js:1605` |
| `caReinsert` | функція | `src/scripts/core/60-core-actions.js:1606` |
| `caWalletOk` | функція | `src/scripts/core/60-core-actions.js:1692` |
| `caEnv` | функція | `src/scripts/core/60-core-actions.js:1693` |
| `caEnvName` | функція | `src/scripts/core/60-core-actions.js:1694` |
| `caEnvCurs` | функція | `src/scripts/core/60-core-actions.js:1695` |
| `caTabsOk` | функція | `src/scripts/core/60-core-actions.js:2041` |
| `caTabNm` | функція | `src/scripts/core/60-core-actions.js:2042` |
| `caTabFresh` | функція | `src/scripts/core/60-core-actions.js:2043` |
| `caTabGone` | функція | `src/scripts/core/60-core-actions.js:2044` |
| `caTabPut` | функція | `src/scripts/core/60-core-actions.js:2045` |
| `caTabNewId` | функція | `src/scripts/core/60-core-actions.js:2051` |
| `caTabKill` | функція | `src/scripts/core/60-core-actions.js:2052` |
| `CA_DOW_UK` | масив | `src/scripts/core/60-core-actions.js:2201` |
| `caDows` | функція | `src/scripts/core/60-core-actions.js:2202` |
| `caRecurList` | функція | `src/scripts/core/60-core-actions.js:2203` |
| `CA_RECUR_DOW` | значення | `src/scripts/core/60-core-actions.js:2204` |
| `CA_RECUR_MAX` | значення | `src/scripts/core/60-core-actions.js:2205` |
| `listeners` | масив | `src/scripts/core/60-core-actions.js:2387` |
| `notify` | функція | `src/scripts/core/60-core-actions.js:2389` |
| `run` | функція | `src/scripts/core/60-core-actions.js:2391` |
| `C` | значення | `src/scripts/core/60-core-actions.js:2435` |

### `src/scripts/core/61-folder-canvas.js` — 15 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `FC_GAP` | значення | `src/scripts/core/61-folder-canvas.js:10` |
| `fcEdit` | значення | `src/scripts/core/61-folder-canvas.js:11` |
| `fcDev` | функція | `src/scripts/core/61-folder-canvas.js:12` |
| `fcCols` | функція | `src/scripts/core/61-folder-canvas.js:13` |
| `fcRectOk` | функція | `src/scripts/core/61-folder-canvas.js:14` |
| `fcSaved` | функція | `src/scripts/core/61-folder-canvas.js:15` |
| `fcList` | функція | `src/scripts/core/61-folder-canvas.js:17` |
| `fcDefSize` | функція | `src/scripts/core/61-folder-canvas.js:23` |
| `fcLayout` | функція | `src/scripts/core/61-folder-canvas.js:40` |
| `fcCardHTML` | функція | `src/scripts/core/61-folder-canvas.js:58` |
| `fcvRender` | функція | `src/scripts/core/61-folder-canvas.js:70` |
| `fcFreeze` | функція | `src/scripts/core/61-folder-canvas.js:97` |
| `fcAlign` | функція | `src/scripts/core/61-folder-canvas.js:101` |
| `fcvBindDrag` | функція | `src/scripts/core/61-folder-canvas.js:112` |
| `fcRz` | значення | `src/scripts/core/61-folder-canvas.js:152` |

### `src/scripts/core/62-block-store.js` — 31 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `BS_KEY` | значення | `src/scripts/core/62-block-store.js:9` |
| `BS_SPH` | масив | `src/scripts/core/62-block-store.js:10` |
| `BS_ITEMS` | обʼєкт | `src/scripts/core/62-block-store.js:14` |
| `BS_GHOST` | обʼєкт | `src/scripts/core/62-block-store.js:55` |
| `BS_REL` | обʼєкт | `src/scripts/core/62-block-store.js:56` |
| `bsLang` | функція | `src/scripts/core/62-block-store.js:57` |
| `bsT` | функція | `src/scripts/core/62-block-store.js:58` |
| `bsReady` | функція | `src/scripts/core/62-block-store.js:61` |
| `bsInStore` | функція | `src/scripts/core/62-block-store.js:62` |
| `bsIsNew` | функція | `src/scripts/core/62-block-store.js:63` |
| `bsRaw` | функція | `src/scripts/core/62-block-store.js:65` |
| `bsGot` | функція | `src/scripts/core/62-block-store.js:68` |
| `bsNewCount` | функція | `src/scripts/core/62-block-store.js:72` |
| `BS_OLD_LIVE` | масив | `src/scripts/core/62-block-store.js:76` |
| `bsOldScan` | функція | `src/scripts/core/62-block-store.js:77` |
| `bsOldOpen` | функція | `src/scripts/core/62-block-store.js:87` |
| `bsSet` | функція | `src/scripts/core/62-block-store.js:101` |
| `bsCatchAt` | значення | `src/scripts/core/62-block-store.js:114` |
| `bsCatchup` | функція | `src/scripts/core/62-block-store.js:115` |
| `bsTrusted` | функція | `src/scripts/core/62-block-store.js:119` |
| `BS_LOOKS` | масив | `src/scripts/core/62-block-store.js:123` |
| `bsPv` | функція | `src/scripts/core/62-block-store.js:125` |
| `bsState` | обʼєкт | `src/scripts/core/62-block-store.js:166` |
| `bsBtn` | функція | `src/scripts/core/62-block-store.js:167` |
| `bsRow` | функція | `src/scripts/core/62-block-store.js:171` |
| `bsHomeHTML` | функція | `src/scripts/core/62-block-store.js:173` |
| `bsTrkHTML` | функція | `src/scripts/core/62-block-store.js:193` |
| `bsPageHTML` | функція | `src/scripts/core/62-block-store.js:198` |
| `bsRedraw` | функція | `src/scripts/core/62-block-store.js:213` |
| `bsToast` | функція | `src/scripts/core/62-block-store.js:223` |
| `bsOpen` | функція | `src/scripts/core/62-block-store.js:224` |

### `src/scripts/core/63-widget-sheet.js` — 22 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `WD_ROWS` | значення | `src/scripts/core/63-widget-sheet.js:7` |
| `WD_SZ_CELL` | обʼєкт | `src/scripts/core/63-widget-sheet.js:8` |
| `WD_CC` | масив | `src/scripts/core/63-widget-sheet.js:9` |
| `wdDev` | функція | `src/scripts/core/63-widget-sheet.js:10` |
| `wdCols` | функція | `src/scripts/core/63-widget-sheet.js:11` |
| `wdCell` | функція | `src/scripts/core/63-widget-sheet.js:13` |
| `wdTierOf` | функція | `src/scripts/core/63-widget-sheet.js:22` |
| `wdTier` | функція | `src/scripts/core/63-widget-sheet.js:29` |
| `wdSetCell` | функція | `src/scripts/core/63-widget-sheet.js:31` |
| `wdCcOf` | функція | `src/scripts/core/63-widget-sheet.js:37` |
| `wdDevNow` | значення | `src/scripts/core/63-widget-sheet.js:39` |
| `WS_KEYS` | масив | `src/scripts/core/63-widget-sheet.js:43` |
| `WS_PAL` | функція | `src/scripts/core/63-widget-sheet.js:45` |
| `wsName` | функція | `src/scripts/core/63-widget-sheet.js:46` |
| `wdSheet` | функція | `src/scripts/core/63-widget-sheet.js:51` |
| `wsGoal` | функція | `src/scripts/core/63-widget-sheet.js:347` |
| `wsQ` | функція | `src/scripts/core/63-widget-sheet.js:348` |
| `wdDup` | функція | `src/scripts/core/63-widget-sheet.js:351` |
| `wdRemove` | функція | `src/scripts/core/63-widget-sheet.js:357` |
| `t` | значення | `src/scripts/core/63-widget-sheet.js:374` |
| `hostOf` | функція | `src/scripts/core/63-widget-sheet.js:375` |
| `stop` | функція | `src/scripts/core/63-widget-sheet.js:376` |

### `src/scripts/core/64-rich-text.js` — 22 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `TX_RICH` | обʼєкт | `src/scripts/core/64-rich-text.js:7` |
| `TX_URL` | значення | `src/scripts/core/64-rich-text.js:8` |
| `TX_MARKS` | масив | `src/scripts/core/64-rich-text.js:10` |
| `TX_LINK` | значення | `src/scripts/core/64-rich-text.js:16` |
| `txHTML` | функція | `src/scripts/core/64-rich-text.js:18` |
| `txPlain` | функція | `src/scripts/core/64-rich-text.js:33` |
| `txPlainKeep` | функція | `src/scripts/core/64-rich-text.js:39` |
| `TX_BLOCK` | обʼєкт | `src/scripts/core/64-rich-text.js:41` |
| `txMarkOf` | функція | `src/scripts/core/64-rich-text.js:43` |
| `txMerge` | функція | `src/scripts/core/64-rich-text.js:53` |
| `txFromDom` | функція | `src/scripts/core/64-rich-text.js:58` |
| `txFromHTML` | функція | `src/scripts/core/64-rich-text.js:86` |
| `TX_MON` | масив | `src/scripts/core/64-rich-text.js:94` |
| `TX_DOW` | масив | `src/scripts/core/64-rich-text.js:95` |
| `TX_CUR` | обʼєкт | `src/scripts/core/64-rich-text.js:96` |
| `txDateOf` | функція | `src/scripts/core/64-rich-text.js:98` |
| `txMoneyOf` | функція | `src/scripts/core/64-rich-text.js:112` |
| `txFolderList` | функція | `src/scripts/core/64-rich-text.js:120` |
| `txReEsc` | функція | `src/scripts/core/64-rich-text.js:121` |
| `txChips` | функція | `src/scripts/core/64-rich-text.js:123` |
| `txLead` | функція | `src/scripts/core/64-rich-text.js:148` |
| `txChipCard` | функція | `src/scripts/core/64-rich-text.js:155` |

### `src/scripts/core/65-plan.js` — 88 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `PN_TXT` | обʼєкт | `src/scripts/core/65-plan.js:8` |
| `PN_DOW` | обʼєкт | `src/scripts/core/65-plan.js:48` |
| `PN_DOWL` | обʼєкт | `src/scripts/core/65-plan.js:49` |
| `PN_MON` | обʼєкт | `src/scripts/core/65-plan.js:50` |
| `PN_MONG` | обʼєкт | `src/scripts/core/65-plan.js:52` |
| `PN_QC` | обʼєкт | `src/scripts/core/65-plan.js:53` |
| `PN_FC` | масив | `src/scripts/core/65-plan.js:54` |
| `PN_ICO` | обʼєкт | `src/scripts/core/65-plan.js:55` |
| `pnLang` | функція | `src/scripts/core/65-plan.js:70` |
| `pnT` | функція | `src/scripts/core/65-plan.js:71` |
| `pnPer` | значення | `src/scripts/core/65-plan.js:74` |
| `pnRemember` | функція | `src/scripts/core/65-plan.js:79` |
| `pnBack` | значення | `src/scripts/core/65-plan.js:81` |
| `pnInboxOn` | функція | `src/scripts/core/65-plan.js:82` |
| `pnInboxOld` | функція | `src/scripts/core/65-plan.js:83` |
| `pnToday` | функція | `src/scripts/core/65-plan.js:85` |
| `pnDay` | функція | `src/scripts/core/65-plan.js:86` |
| `pnAdd` | функція | `src/scripts/core/65-plan.js:87` |
| `pnMon` | функція | `src/scripts/core/65-plan.js:88` |
| `pnDowI` | функція | `src/scripts/core/65-plan.js:89` |
| `pnHM` | функція | `src/scripts/core/65-plan.js:90` |
| `pnEnd` | функція | `src/scripts/core/65-plan.js:91` |
| `pnRaw` | функція | `src/scripts/core/65-plan.js:93` |
| `pnFolder` | функція | `src/scripts/core/65-plan.js:95` |
| `pnFolderColor` | функція | `src/scripts/core/65-plan.js:96` |
| `pnTaskDate` | функція | `src/scripts/core/65-plan.js:107` |
| `pnTaskOn` | функція | `src/scripts/core/65-plan.js:108` |
| `pnInboxDay` | функція | `src/scripts/core/65-plan.js:119` |
| `pnItems` | функція | `src/scripts/core/65-plan.js:120` |
| `pnDayRead` | функція | `src/scripts/core/65-plan.js:127` |
| `pnFind` | функція | `src/scripts/core/65-plan.js:133` |
| `pnChip` | функція | `src/scripts/core/65-plan.js:135` |
| `pnCheck` | функція | `src/scripts/core/65-plan.js:139` |
| `pnStarBtn` | функція | `src/scripts/core/65-plan.js:140` |
| `pnMeta` | функція | `src/scripts/core/65-plan.js:141` |
| `pnRow` | функція | `src/scripts/core/65-plan.js:150` |
| `pnMainHTML` | функція | `src/scripts/core/65-plan.js:157` |
| `pnNowStars` | функція | `src/scripts/core/65-plan.js:181` |
| `pnNowTask` | функція | `src/scripts/core/65-plan.js:183` |
| `pnNowPick` | функція | `src/scripts/core/65-plan.js:190` |
| `pnNowC` | значення | `src/scripts/core/65-plan.js:197` |
| `pnNowHTML` | функція | `src/scripts/core/65-plan.js:198` |
| `pnNowWait` | функція | `src/scripts/core/65-plan.js:222` |
| `pnNowGo` | функція | `src/scripts/core/65-plan.js:223` |
| `pnNowDone` | функція | `src/scripts/core/65-plan.js:230` |
| `pnShort` | функція | `src/scripts/core/65-plan.js:235` |
| `pnAddHTML` | функція | `src/scripts/core/65-plan.js:236` |
| `pnHoursHTML` | функція | `src/scripts/core/65-plan.js:239` |
| `pnQuadHTML` | функція | `src/scripts/core/65-plan.js:265` |
| `pnWkView` | значення | `src/scripts/core/65-plan.js:281` |
| `pnWkColor` | функція | `src/scripts/core/65-plan.js:282` |
| `pnWkCapHTML` | функція | `src/scripts/core/65-plan.js:283` |
| `pnWeekHTML` | функція | `src/scripts/core/65-plan.js:323` |
| `pnMonCapHTML` | функція | `src/scripts/core/65-plan.js:339` |
| `pnMonthHTML` | функція | `src/scripts/core/65-plan.js:350` |
| `pnYearHTML` | функція | `src/scripts/core/65-plan.js:367` |
| `pnRing` | функція | `src/scripts/core/65-plan.js:387` |
| `pnHead` | функція | `src/scripts/core/65-plan.js:391` |
| `pnInboxList` | функція | `src/scripts/core/65-plan.js:408` |
| `pnDaysBetween` | функція | `src/scripts/core/65-plan.js:412` |
| `pnInboxGoal` | функція | `src/scripts/core/65-plan.js:413` |
| `pnInboxRow` | функція | `src/scripts/core/65-plan.js:419` |
| `pnRelList` | функція | `src/scripts/core/65-plan.js:427` |
| `pnRelHTML` | функція | `src/scripts/core/65-plan.js:432` |
| `pnInboxLink` | функція | `src/scripts/core/65-plan.js:439` |
| `pnInboxGoalSheet` | функція | `src/scripts/core/65-plan.js:444` |
| `pnInboxHTML` | функція | `src/scripts/core/65-plan.js:452` |
| `pnInboxAdd` | функція | `src/scripts/core/65-plan.js:461` |
| `pnInboxAct` | функція | `src/scripts/core/65-plan.js:469` |
| `pnStrip` | функція | `src/scripts/core/65-plan.js:475` |
| `pnFlowHint` | функція | `src/scripts/core/65-plan.js:480` |
| `pnCapLine` | функція | `src/scripts/core/65-plan.js:485` |
| `pnRender` | функція | `src/scripts/core/65-plan.js:493` |
| `pnSave` | функція | `src/scripts/core/65-plan.js:523` |
| `pnSplit` | функція | `src/scripts/core/65-plan.js:524` |
| `pnToggleDone` | функція | `src/scripts/core/65-plan.js:525` |
| `pnToggleStar` | функція | `src/scripts/core/65-plan.js:531` |
| `pnFolderSheet` | функція | `src/scripts/core/65-plan.js:537` |
| `pnQuadSheet` | функція | `src/scripts/core/65-plan.js:544` |
| `pnOpen` | функція | `src/scripts/core/65-plan.js:550` |
| `pnAddTask` | функція | `src/scripts/core/65-plan.js:568` |
| `pnFlowOpen` | функція | `src/scripts/core/65-plan.js:576` |
| `pnBind` | функція | `src/scripts/core/65-plan.js:580` |
| `pnTop` | функція | `src/scripts/core/65-plan.js:656` |
| `pnIsOpen` | функція | `src/scripts/core/65-plan.js:657` |
| `goPlan` | функція | `src/scripts/core/65-plan.js:660` |
| `goPlanAt` | функція | `src/scripts/core/65-plan.js:669` |
| `goPlanInbox` | функція | `src/scripts/core/65-plan.js:684` |

### `src/scripts/core/66-year-planner.js` — 148 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `ypSel` | значення | `src/scripts/core/66-year-planner.js:9` |
| `ypBack` | значення | `src/scripts/core/66-year-planner.js:10` |
| `ypBackFk` | значення | `src/scripts/core/66-year-planner.js:11` |
| `YP_QN` | масив | `src/scripts/core/66-year-planner.js:12` |
| `ypT` | функція | `src/scripts/core/66-year-planner.js:13` |
| `ypFreeWishes` | функція | `src/scripts/core/66-year-planner.js:16` |
| `ypCur` | функція | `src/scripts/core/66-year-planner.js:19` |
| `ypShowFree` | значення | `src/scripts/core/66-year-planner.js:27` |
| `ypPct` | функція | `src/scripts/core/66-year-planner.js:28` |
| `ypPill` | функція | `src/scripts/core/66-year-planner.js:29` |
| `ypFreePill` | функція | `src/scripts/core/66-year-planner.js:35` |
| `ypLinks` | функція | `src/scripts/core/66-year-planner.js:42` |
| `ypHero` | функція | `src/scripts/core/66-year-planner.js:45` |
| `ypTiles` | функція | `src/scripts/core/66-year-planner.js:53` |
| `ypMonthSaved` | функція | `src/scripts/core/66-year-planner.js:80` |
| `ypMonthTarget` | функція | `src/scripts/core/66-year-planner.js:84` |
| `ypTempo` | функція | `src/scripts/core/66-year-planner.js:90` |
| `ypNumLog` | функція | `src/scripts/core/66-year-planner.js:102` |
| `ypFmtNum` | функція | `src/scripts/core/66-year-planner.js:103` |
| `ypSpark` | функція | `src/scripts/core/66-year-planner.js:104` |
| `ypNumPace` | функція | `src/scripts/core/66-year-planner.js:111` |
| `ypMoments` | функція | `src/scripts/core/66-year-planner.js:118` |
| `ypTrackers` | функція | `src/scripts/core/66-year-planner.js:125` |
| `ypNumRecord` | функція | `src/scripts/core/66-year-planner.js:140` |
| `ypWishCard` | функція | `src/scripts/core/66-year-planner.js:159` |
| `ypNewCard` | функція | `src/scripts/core/66-year-planner.js:164` |
| `YP_DOW` | обʼєкт | `src/scripts/core/66-year-planner.js:169` |
| `ypAddDays` | функція | `src/scripts/core/66-year-planner.js:170` |
| `ypWeekMon` | функція | `src/scripts/core/66-year-planner.js:171` |
| `ypDow` | функція | `src/scripts/core/66-year-planner.js:172` |
| `ypWeekend` | функція | `src/scripts/core/66-year-planner.js:175` |
| `ypWeekEnd` | функція | `src/scripts/core/66-year-planner.js:176` |
| `ypWeekTasks` | функція | `src/scripts/core/66-year-planner.js:177` |
| `ypWeekHTML` | функція | `src/scripts/core/66-year-planner.js:183` |
| `ypAddWeekStep` | функція | `src/scripts/core/66-year-planner.js:191` |
| `ypReady` | функція | `src/scripts/core/66-year-planner.js:202` |
| `ypBoardReady` | функція | `src/scripts/core/66-year-planner.js:204` |
| `ypBoardNotReady` | функція | `src/scripts/core/66-year-planner.js:205` |
| `ypNotReady` | функція | `src/scripts/core/66-year-planner.js:206` |
| `YP_SZ` | обʼєкт | `src/scripts/core/66-year-planner.js:209` |
| `ypSz` | функція | `src/scripts/core/66-year-planner.js:210` |
| `ypSzLabel` | функція | `src/scripts/core/66-year-planner.js:211` |
| `ypSetSz` | функція | `src/scripts/core/66-year-planner.js:212` |
| `ypSzTag` | функція | `src/scripts/core/66-year-planner.js:214` |
| `ypSzPick` | функція | `src/scripts/core/66-year-planner.js:215` |
| `ypSzSum` | функція | `src/scripts/core/66-year-planner.js:217` |
| `ypSzSumTxt` | функція | `src/scripts/core/66-year-planner.js:223` |
| `ypAiWeekLoad` | функція | `src/scripts/core/66-year-planner.js:226` |
| `ypSizeSheet` | функція | `src/scripts/core/66-year-planner.js:240` |
| `ypPushTask` | функція | `src/scripts/core/66-year-planner.js:245` |
| `ypPlanKey` | функція | `src/scripts/core/66-year-planner.js:262` |
| `ypPlanSame` | функція | `src/scripts/core/66-year-planner.js:263` |
| `ypPlannedFor` | функція | `src/scripts/core/66-year-planner.js:264` |
| `ypPlanWhen` | функція | `src/scripts/core/66-year-planner.js:275` |
| `ypPlanStep` | функція | `src/scripts/core/66-year-planner.js:280` |
| `ypRoad` | функція | `src/scripts/core/66-year-planner.js:301` |
| `ypEmpty` | функція | `src/scripts/core/66-year-planner.js:313` |
| `ypTitle` | функція | `src/scripts/core/66-year-planner.js:324` |
| `ypHTML` | функція | `src/scripts/core/66-year-planner.js:328` |
| `ypRender` | функція | `src/scripts/core/66-year-planner.js:351` |
| `ypBind` | функція | `src/scripts/core/66-year-planner.js:360` |
| `ypItemGoalId` | функція | `src/scripts/core/66-year-planner.js:418` |
| `ypGoalChip` | функція | `src/scripts/core/66-year-planner.js:419` |
| `ypPerMonthAll` | функція | `src/scripts/core/66-year-planner.js:424` |
| `ypMonthSavedAll` | функція | `src/scripts/core/66-year-planner.js:425` |
| `ypPlanMonthHTML` | функція | `src/scripts/core/66-year-planner.js:426` |
| `ypPlanYearMs` | функція | `src/scripts/core/66-year-planner.js:438` |
| `ypPlanYearFoot` | функція | `src/scripts/core/66-year-planner.js:444` |
| `ypPlanBind` | функція | `src/scripts/core/66-year-planner.js:452` |
| `ypWishOf` | функція | `src/scripts/core/66-year-planner.js:468` |
| `ypDoneHTML` | функція | `src/scripts/core/66-year-planner.js:469` |
| `ypDoneShelf` | функція | `src/scripts/core/66-year-planner.js:477` |
| `ypProofPhoto` | функція | `src/scripts/core/66-year-planner.js:484` |
| `ypMoveToDone` | функція | `src/scripts/core/66-year-planner.js:511` |
| `ypHomeHint` | функція | `src/scripts/core/66-year-planner.js:525` |
| `ypGoalsOfFolder` | функція | `src/scripts/core/66-year-planner.js:539` |
| `ypFolderGoalPhoto` | функція | `src/scripts/core/66-year-planner.js:540` |
| `ypFolderGoalFocus` | функція | `src/scripts/core/66-year-planner.js:541` |
| `YP_FC_DEF` | обʼєкт | `src/scripts/core/66-year-planner.js:544` |
| `ypFcOn` | функція | `src/scripts/core/66-year-planner.js:545` |
| `ypFolderGoalHTML` | функція | `src/scripts/core/66-year-planner.js:546` |
| `ypFcardSheet` | функція | `src/scripts/core/66-year-planner.js:612` |
| `ypFolderGoalBind` | функція | `src/scripts/core/66-year-planner.js:629` |
| `ypFlowAsk` | функція | `src/scripts/core/66-year-planner.js:638` |
| `ypWeekendHint` | функція | `src/scripts/core/66-year-planner.js:647` |
| `ypFlowOpenNext` | функція | `src/scripts/core/66-year-planner.js:652` |
| `ypFlowOpen` | функція | `src/scripts/core/66-year-planner.js:659` |
| `ypDock` | функція | `src/scripts/core/66-year-planner.js:664` |
| `YP_BATCH_MAX` | значення | `src/scripts/core/66-year-planner.js:675` |
| `YP_TYPE_UK` | обʼєкт | `src/scripts/core/66-year-planner.js:676` |
| `YP_TYPE_EN` | обʼєкт | `src/scripts/core/66-year-planner.js:677` |
| `ypYm` | функція | `src/scripts/core/66-year-planner.js:678` |
| `ypBatchPrepare` | функція | `src/scripts/core/66-year-planner.js:680` |
| `ypBatchSheet` | функція | `src/scripts/core/66-year-planner.js:761` |
| `ypBatchApply` | функція | `src/scripts/core/66-year-planner.js:791` |
| `ypBatchUndo` | функція | `src/scripts/core/66-year-planner.js:844` |
| `ypView` | значення | `src/scripts/core/66-year-planner.js:885` |
| `ypFromWall` | значення | `src/scripts/core/66-year-planner.js:886` |
| `ypWallF` | значення | `src/scripts/core/66-year-planner.js:887` |
| `ypTab` | функція | `src/scripts/core/66-year-planner.js:890` |
| `ypSetTab` | функція | `src/scripts/core/66-year-planner.js:891` |
| `YP_SENS` | масив | `src/scripts/core/66-year-planner.js:894` |
| `ypPrefs` | функція | `src/scripts/core/66-year-planner.js:895` |
| `ypSetPref` | функція | `src/scripts/core/66-year-planner.js:899` |
| `ypStartDs` | функція | `src/scripts/core/66-year-planner.js:906` |
| `ypPrevYm` | функція | `src/scripts/core/66-year-planner.js:912` |
| `ypStatus` | функція | `src/scripts/core/66-year-planner.js:917` |
| `ypStatusTxt` | функція | `src/scripts/core/66-year-planner.js:948` |
| `ypStatusRow` | функція | `src/scripts/core/66-year-planner.js:952` |
| `ypDaysTxt` | функція | `src/scripts/core/66-year-planner.js:956` |
| `ypNearestGoal` | функція | `src/scripts/core/66-year-planner.js:962` |
| `window.ypNearest` | функція | `src/scripts/core/66-year-planner.js:967` |
| `ypDoneGoals` | функція | `src/scripts/core/66-year-planner.js:968` |
| `ypWallCard` | функція | `src/scripts/core/66-year-planner.js:972` |
| `ypWallWeek` | функція | `src/scripts/core/66-year-planner.js:989` |
| `ypWallMoney` | функція | `src/scripts/core/66-year-planner.js:998` |
| `ypWallLine` | функція | `src/scripts/core/66-year-planner.js:1005` |
| `ypWallHTML` | функція | `src/scripts/core/66-year-planner.js:1014` |
| `ypWallBind` | функція | `src/scripts/core/66-year-planner.js:1048` |
| `ypTodayTasks` | функція | `src/scripts/core/66-year-planner.js:1083` |
| `ypPathToday` | функція | `src/scripts/core/66-year-planner.js:1089` |
| `ypPathBehind` | функція | `src/scripts/core/66-year-planner.js:1099` |
| `ypNext` | функція | `src/scripts/core/66-year-planner.js:1106` |
| `ypChips` | функція | `src/scripts/core/66-year-planner.js:1111` |
| `ypPathHero` | функція | `src/scripts/core/66-year-planner.js:1118` |
| `ypQBar` | функція | `src/scripts/core/66-year-planner.js:1130` |
| `ypPathRow` | функція | `src/scripts/core/66-year-planner.js:1134` |
| `ypPathHTML` | функція | `src/scripts/core/66-year-planner.js:1149` |
| `ypQuickStep` | функція | `src/scripts/core/66-year-planner.js:1163` |
| `ypSwipeBind` | функція | `src/scripts/core/66-year-planner.js:1173` |
| `ypAddTodayStep` | функція | `src/scripts/core/66-year-planner.js:1192` |
| `ypFlowCatchAll` | функція | `src/scripts/core/66-year-planner.js:1201` |
| `ypPop` | функція | `src/scripts/core/66-year-planner.js:1212` |
| `ypSettings` | функція | `src/scripts/core/66-year-planner.js:1234` |
| `ypMenu` | функція | `src/scripts/core/66-year-planner.js:1254` |
| `ypTry` | функція | `src/scripts/core/66-year-planner.js:1263` |
| `ypMoveMsPlan` | функція | `src/scripts/core/66-year-planner.js:1265` |
| `ypMoveMsSet` | функція | `src/scripts/core/66-year-planner.js:1270` |
| `ypFinishPlan` | функція | `src/scripts/core/66-year-planner.js:1272` |
| `ypUndoToast` | функція | `src/scripts/core/66-year-planner.js:1283` |
| `ypAfter` | функція | `src/scripts/core/66-year-planner.js:1292` |
| `ypCatch` | функція | `src/scripts/core/66-year-planner.js:1297` |
| `ypDateTxt` | функція | `src/scripts/core/66-year-planner.js:1340` |
| `ypFlowCatch` | функція | `src/scripts/core/66-year-planner.js:1344` |
| `ypRefresh` | функція | `src/scripts/core/66-year-planner.js:1354` |
| `goYearPlanBack` | функція | `src/scripts/core/66-year-planner.js:1355` |
| `goYearPlan` | функція | `src/scripts/core/66-year-planner.js:1356` |
| `window.goYearPlan` | значення | `src/scripts/core/66-year-planner.js:1365` |

### `src/scripts/core/67-work-panel.js` — 9 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `wkpYm` | обʼєкт | `src/scripts/core/67-work-panel.js:8` |
| `WKP_ENV_C` | масив | `src/scripts/core/67-work-panel.js:9` |
| `wkpMonth` | функція | `src/scripts/core/67-work-panel.js:10` |
| `wkpMoney` | функція | `src/scripts/core/67-work-panel.js:11` |
| `wkpMoved` | функція | `src/scripts/core/67-work-panel.js:13` |
| `wkpEnvRows` | функція | `src/scripts/core/67-work-panel.js:16` |
| `wkpCalHTML` | функція | `src/scripts/core/67-work-panel.js:21` |
| `wkPanelHTML` | функція | `src/scripts/core/67-work-panel.js:34` |
| `wkpAct` | функція | `src/scripts/core/67-work-panel.js:81` |

### `src/scripts/core/68-ready-folders.js` — 6 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `RF_SPH_EN` | обʼєкт | `src/scripts/core/68-ready-folders.js:7` |
| `rfItems` | функція | `src/scripts/core/68-ready-folders.js:10` |
| `rfFind` | функція | `src/scripts/core/68-ready-folders.js:17` |
| `rfInstalled` | функція | `src/scripts/core/68-ready-folders.js:19` |
| `rfStoreHTML` | функція | `src/scripts/core/68-ready-folders.js:20` |
| `rfInstall` | функція | `src/scripts/core/68-ready-folders.js:28` |

### `src/scripts/core/69-vis-session.js` — 6 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `VS_T` | обʼєкт | `src/scripts/core/69-vis-session.js:10` |
| `vsT` | функція | `src/scripts/core/69-vis-session.js:32` |
| `visFocusWish` | функція | `src/scripts/core/69-vis-session.js:35` |
| `vsTimer` | значення | `src/scripts/core/69-vis-session.js:41` |
| `visSession` | функція | `src/scripts/core/69-vis-session.js:42` |
| `window.visSession` | значення | `src/scripts/core/69-vis-session.js:117` |

### `src/scripts/core/70-wish-path.js` — 14 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `WP_WHY` | масив | `src/scripts/core/70-wish-path.js:9` |
| `WP_RES` | масив | `src/scripts/core/70-wish-path.js:18` |
| `WP_OBS` | масив | `src/scripts/core/70-wish-path.js:25` |
| `WP_PLAN_GEN` | масив | `src/scripts/core/70-wish-path.js:60` |
| `WP_Q` | обʼєкт | `src/scripts/core/70-wish-path.js:64` |
| `wpEn` | функція | `src/scripts/core/70-wish-path.js:74` |
| `wpL` | функція | `src/scripts/core/70-wish-path.js:75` |
| `wpObsByKey` | функція | `src/scripts/core/70-wish-path.js:76` |
| `wishObsName` | функція | `src/scripts/core/70-wish-path.js:77` |
| `wishPathTpl` | функція | `src/scripts/core/70-wish-path.js:81` |
| `wishPathSheet` | функція | `src/scripts/core/70-wish-path.js:95` |
| `window.wishPathSheet` | значення | `src/scripts/core/70-wish-path.js:148` |
| `wishObsLibrary` | функція | `src/scripts/core/70-wish-path.js:154` |
| `window.wishObsLibrary` | значення | `src/scripts/core/70-wish-path.js:199` |

### `src/scripts/core/71-lenses.js` — 41 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `tdManual` | значення | `src/scripts/core/71-lenses.js:16` |
| `tdOpen` | значення | `src/scripts/core/71-lenses.js:17` |
| `tdName` | функція | `src/scripts/core/71-lenses.js:18` |
| `TD_DAYS` | масив | `src/scripts/core/71-lenses.js:19` |
| `TD_MON` | масив | `src/scripts/core/71-lenses.js:20` |
| `tdNowH` | функція | `src/scripts/core/71-lenses.js:22` |
| `tdHM` | функція | `src/scripts/core/71-lenses.js:23` |
| `tdAuto` | функція | `src/scripts/core/71-lenses.js:24` |
| `tdBlocks` | функція | `src/scripts/core/71-lenses.js:30` |
| `tdIsland` | функція | `src/scripts/core/71-lenses.js:35` |
| `tdRing` | функція | `src/scripts/core/71-lenses.js:43` |
| `tdPart` | функція | `src/scripts/core/71-lenses.js:48` |
| `tdDay` | функція | `src/scripts/core/71-lenses.js:50` |
| `tdRes` | функція | `src/scripts/core/71-lenses.js:71` |
| `tdPlan` | функція | `src/scripts/core/71-lenses.js:90` |
| `tdRender` | функція | `src/scripts/core/71-lenses.js:103` |
| `window.tdRender` | значення | `src/scripts/core/71-lenses.js:141` |
| `tdIntent` | функція | `src/scripts/core/71-lenses.js:147` |
| `window.tdIntent` | значення | `src/scripts/core/71-lenses.js:192` |
| `tdFolderFind` | функція | `src/scripts/core/71-lenses.js:195` |
| `tdFolderCardHTML` | функція | `src/scripts/core/71-lenses.js:206` |
| `window.tdFolderCardHTML` | значення | `src/scripts/core/71-lenses.js:221` |
| `window.tdFolderFind` | значення | `src/scripts/core/71-lenses.js:222` |
| `tdEn` | функція | `src/scripts/core/71-lenses.js:228` |
| `tdGoalsCardHTML` | функція | `src/scripts/core/71-lenses.js:229` |
| `window.tdGoalsCardHTML` | значення | `src/scripts/core/71-lenses.js:246` |
| `tdWaitCard` | функція | `src/scripts/core/71-lenses.js:254` |
| `tdDayItems` | функція | `src/scripts/core/71-lenses.js:256` |
| `TD_ICO` | обʼєкт | `src/scripts/core/71-lenses.js:266` |
| `tdDayConflict` | функція | `src/scripts/core/71-lenses.js:270` |
| `tdDayCardHTML` | функція | `src/scripts/core/71-lenses.js:284` |
| `window.tdDayCardHTML` | значення | `src/scripts/core/71-lenses.js:313` |
| `window.tdDayItems` | значення | `src/scripts/core/71-lenses.js:314` |
| `tdWalletCardHTML` | функція | `src/scripts/core/71-lenses.js:316` |
| `window.tdWalletCardHTML` | значення | `src/scripts/core/71-lenses.js:337` |
| `TD_PATH_NAMES` | масив | `src/scripts/core/71-lenses.js:344` |
| `tdPathState` | функція | `src/scripts/core/71-lenses.js:345` |
| `tdPathCardHTML` | функція | `src/scripts/core/71-lenses.js:361` |
| `window.tdPathCardHTML` | значення | `src/scripts/core/71-lenses.js:383` |
| `tdLeaveAI` | функція | `src/scripts/core/71-lenses.js:433` |
| `tdSoon` | функція | `src/scripts/core/71-lenses.js:439` |

### `src/scripts/core/72-rit-finish.js` — 9 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `RFIN_T` | обʼєкт | `src/scripts/core/72-rit-finish.js:12` |
| `rfT` | функція | `src/scripts/core/72-rit-finish.js:26` |
| `rfQuote` | функція | `src/scripts/core/72-rit-finish.js:29` |
| `rfIam` | функція | `src/scripts/core/72-rit-finish.js:35` |
| `rfHasPhotos` | функція | `src/scripts/core/72-rit-finish.js:39` |
| `ritFinishVis` | функція | `src/scripts/core/72-rit-finish.js:41` |
| `rfTimer` | значення | `src/scripts/core/72-rit-finish.js:50` |
| `ritFinishScreen` | функція | `src/scripts/core/72-rit-finish.js:51` |
| `window.ritFinishScreen` | значення | `src/scripts/core/72-rit-finish.js:106` |

### `src/scripts/core/73-rit-media.js` — 4 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `RMS_T` | обʼєкт | `src/scripts/core/73-rit-media.js:9` |
| `rmsT` | функція | `src/scripts/core/73-rit-media.js:27` |
| `ritMediaSheet` | функція | `src/scripts/core/73-rit-media.js:29` |
| `window.ritMediaSheet` | значення | `src/scripts/core/73-rit-media.js:103` |

### `src/scripts/core/74-wish-map2.js` — 10 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `WM2_T` | обʼєкт | `src/scripts/core/74-wish-map2.js:10` |
| `wm2T` | функція | `src/scripts/core/74-wish-map2.js:26` |
| `wm2Env` | функція | `src/scripts/core/74-wish-map2.js:29` |
| `wm2EnvSum` | функція | `src/scripts/core/74-wish-map2.js:30` |
| `wishJarHTML` | функція | `src/scripts/core/74-wish-map2.js:31` |
| `wishJarMenuItem` | функція | `src/scripts/core/74-wish-map2.js:38` |
| `wm2BlocksHTML` | функція | `src/scripts/core/74-wish-map2.js:52` |
| `wm2Bind` | функція | `src/scripts/core/74-wish-map2.js:80` |
| `window.wishJarHTML` | значення | `src/scripts/core/74-wish-map2.js:92` |
| `window.wm2BlocksHTML` | значення | `src/scripts/core/74-wish-map2.js:93` |

### `src/scripts/core/75-rit-history.js` — 7 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `RH_T` | обʼєкт | `src/scripts/core/75-rit-history.js:8` |
| `rhT` | функція | `src/scripts/core/75-rit-history.js:28` |
| `RH_FEEL` | обʼєкт | `src/scripts/core/75-rit-history.js:29` |
| `rhDayItems` | функція | `src/scripts/core/75-rit-history.js:32` |
| `rhMonday` | функція | `src/scripts/core/75-rit-history.js:43` |
| `ritHistory` | функція | `src/scripts/core/75-rit-history.js:45` |
| `window.ritHistory` | значення | `src/scripts/core/75-rit-history.js:115` |

### `src/scripts/core/76-capsule.js` — 16 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `TC_KEY` | значення | `src/scripts/core/76-capsule.js:10` |
| `TC` | масив | `src/scripts/core/76-capsule.js:12` |
| `tcClean` | функція | `src/scripts/core/76-capsule.js:14` |
| `TC_MAX` | значення | `src/scripts/core/76-capsule.js:15` |
| `tcTrusted` | функція | `src/scripts/core/76-capsule.js:19` |
| `tcLoad` | функція | `src/scripts/core/76-capsule.js:20` |
| `window.tcLoad` | значення | `src/scripts/core/76-capsule.js:29` |
| `tcCommit` | функція | `src/scripts/core/76-capsule.js:31` |
| `TC_TX` | обʼєкт | `src/scripts/core/76-capsule.js:41` |
| `tcT` | функція | `src/scripts/core/76-capsule.js:61` |
| `tcFmt` | функція | `src/scripts/core/76-capsule.js:62` |
| `tcIsOpen` | функція | `src/scripts/core/76-capsule.js:63` |
| `capsuleTileInfo` | функція | `src/scripts/core/76-capsule.js:65` |
| `capsuleSheet` | функція | `src/scripts/core/76-capsule.js:72` |
| `wishWallpaper` | функція | `src/scripts/core/76-capsule.js:129` |
| `window.capsuleSheet` | значення | `src/scripts/core/76-capsule.js:163` |

### `src/scripts/core/77-mcp-inbox.js` — 34 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `IN` | значення | `src/scripts/core/77-mcp-inbox.js:27` |
| `MAX` | значення | `src/scripts/core/77-mcp-inbox.js:28` |
| `DONE_KEEP` | значення | `src/scripts/core/77-mcp-inbox.js:29` |
| `STALE_MS` | значення | `src/scripts/core/77-mcp-inbox.js:30` |
| `GAP_MS` | значення | `src/scripts/core/77-mcp-inbox.js:31` |
| `ID` | значення | `src/scripts/core/77-mcp-inbox.js:34` |
| `BLOCK_KEYS` | обʼєкт | `src/scripts/core/77-mcp-inbox.js:35` |
| `kidsOk` | функція | `src/scripts/core/77-mcp-inbox.js:37` |
| `MCP_OPS` | обʼєкт | `src/scripts/core/77-mcp-inbox.js:40` |
| `own` | функція | `src/scripts/core/77-mcp-inbox.js:113` |
| `BAD_ID` | обʼєкт | `src/scripts/core/77-mcp-inbox.js:114` |
| `MID_RE` | значення | `src/scripts/core/77-mcp-inbox.js:115` |
| `isId` | функція | `src/scripts/core/77-mcp-inbox.js:116` |
| `mcField` | функція | `src/scripts/core/77-mcp-inbox.js:117` |
| `MC_SECTION` | функція | `src/scripts/core/77-mcp-inbox.js:150` |
| `mcCheck` | функція | `src/scripts/core/77-mcp-inbox.js:151` |
| `mcDev` | функція | `src/scripts/core/77-mcp-inbox.js:165` |
| `mcRest` | функція | `src/scripts/core/77-mcp-inbox.js:169` |
| `mcRead` | функція | `src/scripts/core/77-mcp-inbox.js:179` |
| `mcWriteDone` | функція | `src/scripts/core/77-mcp-inbox.js:185` |
| `blank` | функція | `src/scripts/core/77-mcp-inbox.js:199` |
| `doneMap` | функція | `src/scripts/core/77-mcp-inbox.js:200` |
| `mcTrim` | функція | `src/scripts/core/77-mcp-inbox.js:205` |
| `mcUpdateDone` | функція | `src/scripts/core/77-mcp-inbox.js:213` |
| `busy` | значення | `src/scripts/core/77-mcp-inbox.js:226` |
| `mcReady` | функція | `src/scripts/core/77-mcp-inbox.js:227` |
| `mcTick` | функція | `src/scripts/core/77-mcp-inbox.js:238` |
| `mcPass` | функція | `src/scripts/core/77-mcp-inbox.js:245` |
| `mcFailSheet` | функція | `src/scripts/core/77-mcp-inbox.js:350` |
| `mcSaveResults` | функція | `src/scripts/core/77-mcp-inbox.js:373` |
| `PEND` | значення | `src/scripts/core/77-mcp-inbox.js:380` |
| `mcPendGet` | функція | `src/scripts/core/77-mcp-inbox.js:381` |
| `mcPendSet` | функція | `src/scripts/core/77-mcp-inbox.js:383` |
| `window.__mcpInbox` | обʼєкт | `src/scripts/core/77-mcp-inbox.js:393` |

### `src/scripts/core/78-now.js` — 20 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `NW_T` | обʼєкт | `src/scripts/core/78-now.js:18` |
| `nwT` | функція | `src/scripts/core/78-now.js:35` |
| `nwReady` | функція | `src/scripts/core/78-now.js:37` |
| `nwStars` | функція | `src/scripts/core/78-now.js:40` |
| `nwOverdue` | функція | `src/scripts/core/78-now.js:47` |
| `nwMain` | значення | `src/scripts/core/78-now.js:61` |
| `nwStarMain` | функція | `src/scripts/core/78-now.js:63` |
| `nwHTML` | функція | `src/scripts/core/78-now.js:69` |
| `nwLS` | функція | `src/scripts/core/78-now.js:99` |
| `nwEveH` | функція | `src/scripts/core/78-now.js:100` |
| `nwEveOn` | функція | `src/scripts/core/78-now.js:101` |
| `nwTmr` | функція | `src/scripts/core/78-now.js:102` |
| `nwDayItems` | функція | `src/scripts/core/78-now.js:104` |
| `nwDayMoney` | функція | `src/scripts/core/78-now.js:110` |
| `nwEveHTML` | функція | `src/scripts/core/78-now.js:117` |
| `nwEveBind` | функція | `src/scripts/core/78-now.js:136` |
| `nwDraft` | значення | `src/scripts/core/78-now.js:157` |
| `nwRender` | функція | `src/scripts/core/78-now.js:159` |
| `nwRefresh` | функція | `src/scripts/core/78-now.js:174` |
| `nwBind` | функція | `src/scripts/core/78-now.js:179` |

### `src/scripts/core/79-capacity.js` — 18 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `dowI` | функція | `src/scripts/core/79-capacity.js:7` |
| `num` | функція | `src/scripts/core/79-capacity.js:8` |
| `norm` | функція | `src/scripts/core/79-capacity.js:9` |
| `setNorm` | функція | `src/scripts/core/79-capacity.js:15` |
| `bh` | функція | `src/scripts/core/79-capacity.js:22` |
| `planned` | функція | `src/scripts/core/79-capacity.js:27` |
| `addDays` | функція | `src/scripts/core/79-capacity.js:32` |
| `weekPlanned` | функція | `src/scripts/core/79-capacity.js:33` |
| `free` | функція | `src/scripts/core/79-capacity.js:35` |
| `weekStats` | функція | `src/scripts/core/79-capacity.js:38` |
| `firstFree` | функція | `src/scripts/core/79-capacity.js:55` |
| `win` | функція | `src/scripts/core/79-capacity.js:61` |
| `suggest` | функція | `src/scripts/core/79-capacity.js:62` |
| `moveSuggest` | функція | `src/scripts/core/79-capacity.js:81` |
| `pad` | функція | `src/scripts/core/79-capacity.js:100` |
| `monthStats` | функція | `src/scripts/core/79-capacity.js:101` |
| `yearStats` | функція | `src/scripts/core/79-capacity.js:118` |
| `window.Capacity` | обʼєкт | `src/scripts/core/79-capacity.js:131` |

### `src/scripts/core/80-wallet-insights.js` — 33 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `wiDay` | функція | `src/scripts/core/80-wallet-insights.js:8` |
| `wiAdd` | функція | `src/scripts/core/80-wallet-insights.js:9` |
| `wiGap` | функція | `src/scripts/core/80-wallet-insights.js:10` |
| `wiSum` | функція | `src/scripts/core/80-wallet-insights.js:11` |
| `wiExp` | функція | `src/scripts/core/80-wallet-insights.js:13` |
| `wiCatOk` | функція | `src/scripts/core/80-wallet-insights.js:14` |
| `wiLims` | функція | `src/scripts/core/80-wallet-insights.js:17` |
| `wiCatSpent` | функція | `src/scripts/core/80-wallet-insights.js:18` |
| `wiLimitCheck` | функція | `src/scripts/core/80-wallet-insights.js:20` |
| `window.wiLimitCheck` | значення | `src/scripts/core/80-wallet-insights.js:33` |
| `wiRiskKeys` | функція | `src/scripts/core/80-wallet-insights.js:36` |
| `wiRisk` | функція | `src/scripts/core/80-wallet-insights.js:37` |
| `wiStock` | функція | `src/scripts/core/80-wallet-insights.js:46` |
| `wiWeek` | функція | `src/scripts/core/80-wallet-insights.js:56` |
| `wiByCat` | функція | `src/scripts/core/80-wallet-insights.js:57` |
| `wiCatLabel` | функція | `src/scripts/core/80-wallet-insights.js:58` |
| `wiCushion` | функція | `src/scripts/core/80-wallet-insights.js:60` |
| `wiUncat` | функція | `src/scripts/core/80-wallet-insights.js:72` |
| `wiHTML` | функція | `src/scripts/core/80-wallet-insights.js:75` |
| `wiBind` | функція | `src/scripts/core/80-wallet-insights.js:96` |
| `wiWeekSheet` | функція | `src/scripts/core/80-wallet-insights.js:103` |
| `wiStockSheet` | функція | `src/scripts/core/80-wallet-insights.js:124` |
| `wiRiskSheet` | функція | `src/scripts/core/80-wallet-insights.js:132` |
| `wiRiskPick` | функція | `src/scripts/core/80-wallet-insights.js:142` |
| `wiCatsSheet` | функція | `src/scripts/core/80-wallet-insights.js:149` |
| `wiCatMenu` | функція | `src/scripts/core/80-wallet-insights.js:158` |
| `wiCatNew` | функція | `src/scripts/core/80-wallet-insights.js:172` |
| `wiUncatSheet` | функція | `src/scripts/core/80-wallet-insights.js:182` |
| `wiPull` | функція | `src/scripts/core/80-wallet-insights.js:210` |
| `wiCashAcc` | функція | `src/scripts/core/80-wallet-insights.js:215` |
| `wiCashCreate` | функція | `src/scripts/core/80-wallet-insights.js:216` |
| `wiWithdraw` | функція | `src/scripts/core/80-wallet-insights.js:221` |
| `window.wiWithdraw` | значення | `src/scripts/core/80-wallet-insights.js:233` |

### `src/scripts/core/81-timeline.js` — 10 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `tlL` | функція | `src/scripts/core/81-timeline.js:11` |
| `tlHM` | функція | `src/scripts/core/81-timeline.js:12` |
| `tlEnd` | функція | `src/scripts/core/81-timeline.js:13` |
| `tlDayWord` | функція | `src/scripts/core/81-timeline.js:14` |
| `tlCanMerge` | функція | `src/scripts/core/81-timeline.js:22` |
| `tlOpen` | значення | `src/scripts/core/81-timeline.js:24` |
| `tlConflict` | функція | `src/scripts/core/81-timeline.js:25` |
| `window.tlConflict` | значення | `src/scripts/core/81-timeline.js:67` |
| `tlUnits` | функція | `src/scripts/core/81-timeline.js:76` |
| `window.tlUnits` | значення | `src/scripts/core/81-timeline.js:88` |

### `src/scripts/core/82-start-core.js` — 38 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `SCS_DONE` | значення | `src/scripts/core/82-start-core.js:15` |
| `scsT` | функція | `src/scripts/core/82-start-core.js:16` |
| `scsLS` | функція | `src/scripts/core/82-start-core.js:17` |
| `scsDone` | функція | `src/scripts/core/82-start-core.js:18` |
| `scsTrusted` | функція | `src/scripts/core/82-start-core.js:21` |
| `scsHasData` | функція | `src/scripts/core/82-start-core.js:29` |
| `scsFirstRun` | функція | `src/scripts/core/82-start-core.js:39` |
| `scsGaveUp` | значення | `src/scripts/core/82-start-core.js:40` |
| `scsWaiting` | функція | `src/scripts/core/82-start-core.js:41` |
| `window.scsFirstRun` | значення | `src/scripts/core/82-start-core.js:42` |
| `SCS_DLG` | обʼєкт | `src/scripts/core/82-start-core.js:45` |
| `scsExample` | функція | `src/scripts/core/82-start-core.js:54` |
| `scsStartDialog` | функція | `src/scripts/core/82-start-core.js:59` |
| `scsChipsHTML` | функція | `src/scripts/core/82-start-core.js:70` |
| `scsWelcome` | функція | `src/scripts/core/82-start-core.js:74` |
| `window.scsWelcome` | значення | `src/scripts/core/82-start-core.js:98` |
| `SCS_CUR` | масив | `src/scripts/core/82-start-core.js:101` |
| `scsCurCode` | функція | `src/scripts/core/82-start-core.js:105` |
| `scsLabel` | функція | `src/scripts/core/82-start-core.js:107` |
| `scsParse` | функція | `src/scripts/core/82-start-core.js:117` |
| `scsFmt` | функція | `src/scripts/core/82-start-core.js:140` |
| `scsGuest` | функція | `src/scripts/core/82-start-core.js:141` |
| `scsIntent` | функція | `src/scripts/core/82-start-core.js:144` |
| `window.scsIntent` | значення | `src/scripts/core/82-start-core.js:164` |
| `window.scsParse` | значення | `src/scripts/core/82-start-core.js:165` |
| `window.scsAfter` | функція | `src/scripts/core/82-start-core.js:167` |
| `scsMarkDone` | функція | `src/scripts/core/82-start-core.js:173` |
| `window.scsActionsHTML` | функція | `src/scripts/core/82-start-core.js:176` |
| `scsToday` | функція | `src/scripts/core/82-start-core.js:185` |
| `scsRowsHTML` | функція | `src/scripts/core/82-start-core.js:199` |
| `window.scsPaneOn` | функція | `src/scripts/core/82-start-core.js:208` |
| `window.scsPaneHTML` | функція | `src/scripts/core/82-start-core.js:209` |
| `scsInOpen` | значення | `src/scripts/core/82-start-core.js:214` |
| `window.scsInlineHTML` | функція | `src/scripts/core/82-start-core.js:215` |
| `window.scsTxt` | функція | `src/scripts/core/82-start-core.js:222` |
| `scsDeepLink` | функція | `src/scripts/core/82-start-core.js:240` |
| `scsAutoOpen` | функція | `src/scripts/core/82-start-core.js:249` |
| `scsBoot` | функція | `src/scripts/core/82-start-core.js:256` |

### `src/scripts/core/83-ai-chat-ux.js` — 16 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `aiuxT` | функція | `src/scripts/core/83-ai-chat-ux.js:9` |
| `window.aiuxStopNote` | функція | `src/scripts/core/83-ai-chat-ux.js:10` |
| `AIUX_COPY` | значення | `src/scripts/core/83-ai-chat-ux.js:11` |
| `AIUX_STOP` | значення | `src/scripts/core/83-ai-chat-ux.js:12` |
| `AIUX_DOWN` | значення | `src/scripts/core/83-ai-chat-ux.js:13` |
| `aiuxAnn` | значення | `src/scripts/core/83-ai-chat-ux.js:14` |
| `aiuxMsgText` | функція | `src/scripts/core/83-ai-chat-ux.js:16` |
| `aiuxCopy` | функція | `src/scripts/core/83-ai-chat-ux.js:21` |
| `aiuxScrollSync` | функція | `src/scripts/core/83-ai-chat-ux.js:31` |
| `aiuxNext` | функція | `src/scripts/core/83-ai-chat-ux.js:37` |
| `aiuxEditable` | функція | `src/scripts/core/83-ai-chat-ux.js:57` |
| `aiuxEdit` | функція | `src/scripts/core/83-ai-chat-ux.js:65` |
| `aiuxEditRender` | функція | `src/scripts/core/83-ai-chat-ux.js:74` |
| `aiuxNextRender` | функція | `src/scripts/core/83-ai-chat-ux.js:83` |
| `aiuxAfterRender` | функція | `src/scripts/core/83-ai-chat-ux.js:91` |
| `window.aiuxAfterRender` | значення | `src/scripts/core/83-ai-chat-ux.js:129` |

### `src/scripts/core/84-office-chat.js` — 75 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `IN` | значення | `src/scripts/core/84-office-chat.js:29` |
| `KEEP` | значення | `src/scripts/core/84-office-chat.js:30` |
| `POLL_MS` | значення | `src/scripts/core/84-office-chat.js:31` |
| `PEEK_MS` | значення | `src/scripts/core/84-office-chat.js:32` |
| `ALIVE_MS` | значення | `src/scripts/core/84-office-chat.js:33` |
| `MAX_PICS` | значення | `src/scripts/core/84-office-chat.js:34` |
| `TO` | обʼєкт | `src/scripts/core/84-office-chat.js:35` |
| `HINTS` | обʼєкт | `src/scripts/core/84-office-chat.js:36` |
| `ID_RE` | значення | `src/scripts/core/84-office-chat.js:41` |
| `SEEN_KEY` | значення | `src/scripts/core/84-office-chat.js:42` |
| `to` | значення | `src/scripts/core/84-office-chat.js:43` |
| `lane` | функція | `src/scripts/core/84-office-chat.js:45` |
| `FACE` | значення | `src/scripts/core/84-office-chat.js:47` |
| `FACE_LISTEN` | значення | `src/scripts/core/84-office-chat.js:48` |
| `FACE_JOY` | значення | `src/scripts/core/84-office-chat.js:49` |
| `faceOf` | функція | `src/scripts/core/84-office-chat.js:50` |
| `pics` | масив | `src/scripts/core/84-office-chat.js:51` |
| `sentThumbs` | обʼєкт | `src/scripts/core/84-office-chat.js:52` |
| `h` | функція | `src/scripts/core/84-office-chat.js:54` |
| `own` | функція | `src/scripts/core/84-office-chat.js:55` |
| `ls` | функція | `src/scripts/core/84-office-chat.js:56` |
| `on` | функція | `src/scripts/core/84-office-chat.js:57` |
| `toast` | функція | `src/scripts/core/84-office-chat.js:58` |
| `buzz` | функція | `src/scripts/core/84-office-chat.js:59` |
| `I` | функція | `src/scripts/core/84-office-chat.js:62` |
| `IC` | обʼєкт | `src/scripts/core/84-office-chat.js:63` |
| `rest` | функція | `src/scripts/core/84-office-chat.js:82` |
| `where` | функція | `src/scripts/core/84-office-chat.js:92` |
| `picKey` | функція | `src/scripts/core/84-office-chat.js:93` |
| `read` | функція | `src/scripts/core/84-office-chat.js:94` |
| `inboxList` | функція | `src/scripts/core/84-office-chat.js:99` |
| `doneMap` | функція | `src/scripts/core/84-office-chat.js:104` |
| `keepLast` | функція | `src/scripts/core/84-office-chat.js:110` |
| `changeInbox` | функція | `src/scripts/core/84-office-chat.js:112` |
| `dropPics` | функція | `src/scripts/core/84-office-chat.js:126` |
| `send` | функція | `src/scripts/core/84-office-chat.js:128` |
| `shrink` | функція | `src/scripts/core/84-office-chat.js:145` |
| `addFiles` | функція | `src/scripts/core/84-office-chat.js:160` |
| `when` | функція | `src/scripts/core/84-office-chat.js:175` |
| `mins` | функція | `src/scripts/core/84-office-chat.js:180` |
| `macOf` | функція | `src/scripts/core/84-office-chat.js:181` |
| `statusText` | функція | `src/scripts/core/84-office-chat.js:182` |
| `officeUrl` | функція | `src/scripts/core/84-office-chat.js:189` |
| `isFinal` | функція | `src/scripts/core/84-office-chat.js:193` |
| `shipCard` | функція | `src/scripts/core/84-office-chat.js:194` |
| `HELP` | значення | `src/scripts/core/84-office-chat.js:207` |
| `more` | обʼєкт | `src/scripts/core/84-office-chat.js:208` |
| `zReply` | функція | `src/scripts/core/84-office-chat.js:209` |
| `zBubbles` | функція | `src/scripts/core/84-office-chat.js:223` |
| `sayAloud` | функція | `src/scripts/core/84-office-chat.js:235` |
| `bubbles` | функція | `src/scripts/core/84-office-chat.js:241` |
| `last` | обʼєкт | `src/scripts/core/84-office-chat.js:279` |
| `render` | функція | `src/scripts/core/84-office-chat.js:280` |
| `finalsAfter` | функція | `src/scripts/core/84-office-chat.js:308` |
| `markSeen` | функція | `src/scripts/core/84-office-chat.js:309` |
| `setDot` | функція | `src/scripts/core/84-office-chat.js:314` |
| `peekTimer` | значення | `src/scripts/core/84-office-chat.js:317` |
| `peek` | функція | `src/scripts/core/84-office-chat.js:318` |
| `timer` | значення | `src/scripts/core/84-office-chat.js:330` |
| `scr` | функція | `src/scripts/core/84-office-chat.js:331` |
| `active` | функція | `src/scripts/core/84-office-chat.js:332` |
| `setStatus` | функція | `src/scripts/core/84-office-chat.js:333` |
| `paintPics` | функція | `src/scripts/core/84-office-chat.js:334` |
| `paintComposer` | функція | `src/scripts/core/84-office-chat.js:339` |
| `paintHints` | функція | `src/scripts/core/84-office-chat.js:349` |
| `grow` | функція | `src/scripts/core/84-office-chat.js:358` |
| `build` | функція | `src/scripts/core/84-office-chat.js:359` |
| `mic` | функція | `src/scripts/core/84-office-chat.js:426` |
| `onListClick` | функція | `src/scripts/core/84-office-chat.js:443` |
| `refresh` | функція | `src/scripts/core/84-office-chat.js:483` |
| `loop` | функція | `src/scripts/core/84-office-chat.js:492` |
| `goOffice` | функція | `src/scripts/core/84-office-chat.js:498` |
| `peeked` | значення | `src/scripts/core/84-office-chat.js:513` |
| `reveal` | функція | `src/scripts/core/84-office-chat.js:514` |
| `window.goOffice` | значення | `src/scripts/core/84-office-chat.js:526` |

### `src/scripts/page-editor/01-palette.js` — 18 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `PGS_CATS` | масив | `src/scripts/page-editor/01-palette.js:5` |
| `pgsCatOf` | функція | `src/scripts/page-editor/01-palette.js:16` |
| `CATALOG` | значення | `src/scripts/page-editor/01-palette.js:21` |
| `PGS_SYN` | обʼєкт | `src/scripts/page-editor/01-palette.js:25` |
| `PGS_ICONS` | обʼєкт | `src/scripts/page-editor/01-palette.js:60` |
| `pgsIc` | функція | `src/scripts/page-editor/01-palette.js:133` |
| `bridge` | функція | `src/scripts/page-editor/01-palette.js:135` |
| `editor` | значення | `src/scripts/page-editor/01-palette.js:136` |
| `scr` | значення | `src/scripts/page-editor/01-palette.js:137` |
| `uid` | функція | `src/scripts/page-editor/01-palette.js:138` |
| `esc` | функція | `src/scripts/page-editor/01-palette.js:139` |
| `txtOf` | функція | `src/scripts/page-editor/01-palette.js:142` |
| `setTxt` | функція | `src/scripts/page-editor/01-palette.js:143` |
| `locate` | функція | `src/scripts/page-editor/01-palette.js:145` |
| `save` | функція | `src/scripts/page-editor/01-palette.js:153` |
| `moveBlock` | функція | `src/scripts/page-editor/01-palette.js:157` |
| `snapshotArr` | функція | `src/scripts/page-editor/01-palette.js:179` |
| `restoreArr` | функція | `src/scripts/page-editor/01-palette.js:180` |

### `src/scripts/page-editor/02-block-styles.js` — 75 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `txRich` | функція | `src/scripts/page-editor/02-block-styles.js:2` |
| `txIsRich` | функція | `src/scripts/page-editor/02-block-styles.js:3` |
| `PG_NETS` | масив | `src/scripts/page-editor/02-block-styles.js:9` |
| `PG_NOT_AUTHOR` | обʼєкт | `src/scripts/page-editor/02-block-styles.js:24` |
| `pgYtId` | функція | `src/scripts/page-editor/02-block-styles.js:25` |
| `pgSocial` | функція | `src/scripts/page-editor/02-block-styles.js:26` |
| `pgUrlOnly` | функція | `src/scripts/page-editor/02-block-styles.js:77` |
| `pgAttSub` | функція | `src/scripts/page-editor/02-block-styles.js:85` |
| `pgLinkCard` | функція | `src/scripts/page-editor/02-block-styles.js:90` |
| `equalizeWidths` | функція | `src/scripts/page-editor/02-block-styles.js:119` |
| `PGH_FONTS` | обʼєкт | `src/scripts/page-editor/02-block-styles.js:122` |
| `PGH_CLR_VAR` | обʼєкт | `src/scripts/page-editor/02-block-styles.js:126` |
| `headingClr` | функція | `src/scripts/page-editor/02-block-styles.js:127` |
| `headingStyle` | функція | `src/scripts/page-editor/02-block-styles.js:132` |
| `pgShowHidden` | значення | `src/scripts/page-editor/02-block-styles.js:144` |
| `condMet` | функція | `src/scripts/page-editor/02-block-styles.js:145` |
| `moveBlockSide` | функція | `src/scripts/page-editor/02-block-styles.js:164` |
| `undoMove` | функція | `src/scripts/page-editor/02-block-styles.js:199` |
| `redoMove` | функція | `src/scripts/page-editor/02-block-styles.js:204` |
| `undoStack` | масив | `src/scripts/page-editor/02-block-styles.js:211` |
| `pushOp` | функція | `src/scripts/page-editor/02-block-styles.js:212` |
| `doUndo` | функція | `src/scripts/page-editor/02-block-styles.js:218` |
| `doRedo` | функція | `src/scripts/page-editor/02-block-styles.js:219` |
| `syncUndoBtn` | функція | `src/scripts/page-editor/02-block-styles.js:220` |
| `STATUS_COLORS` | обʼєкт | `src/scripts/page-editor/02-block-styles.js:230` |
| `STATUS_ORDER` | масив | `src/scripts/page-editor/02-block-styles.js:231` |
| `dbColType` | функція | `src/scripts/page-editor/02-block-styles.js:232` |
| `dbFmtNum` | функція | `src/scripts/page-editor/02-block-styles.js:233` |
| `PG_GONE` | обʼєкт | `src/scripts/page-editor/02-block-styles.js:237` |
| `PG_LEGACY` | обʼєкт | `src/scripts/page-editor/02-block-styles.js:245` |
| `pgT` | функція | `src/scripts/page-editor/02-block-styles.js:246` |
| `pgLgText` | функція | `src/scripts/page-editor/02-block-styles.js:247` |
| `pgLegacyBlocks` | функція | `src/scripts/page-editor/02-block-styles.js:250` |
| `pgLegacyHTML` | функція | `src/scripts/page-editor/02-block-styles.js:273` |
| `CHN_MAX` | значення | `src/scripts/page-editor/02-block-styles.js:297` |
| `chnUrl` | функція | `src/scripts/page-editor/02-block-styles.js:298` |
| `chnTile` | функція | `src/scripts/page-editor/02-block-styles.js:303` |
| `pgChanHTML` | функція | `src/scripts/page-editor/02-block-styles.js:310` |
| `chnAdd` | функція | `src/scripts/page-editor/02-block-styles.js:317` |
| `chnRemove` | функція | `src/scripts/page-editor/02-block-styles.js:328` |
| `chnRename` | функція | `src/scripts/page-editor/02-block-styles.js:335` |
| `pgBookHTML` | функція | `src/scripts/page-editor/02-block-styles.js:346` |
| `inner` | функція | `src/scripts/page-editor/02-block-styles.js:357` |
| `dbEnsure` | функція | `src/scripts/page-editor/02-block-styles.js:628` |
| `dbHTML` | функція | `src/scripts/page-editor/02-block-styles.js:645` |
| `pgSgBusy` | значення | `src/scripts/page-editor/02-block-styles.js:695` |
| `pgSgPlace` | функція | `src/scripts/page-editor/02-block-styles.js:696` |
| `PGLAST` | значення | `src/scripts/page-editor/02-block-styles.js:704` |
| `pgLastGet` | функція | `src/scripts/page-editor/02-block-styles.js:705` |
| `pgLastSet` | функція | `src/scripts/page-editor/02-block-styles.js:706` |
| `PGRECENT` | значення | `src/scripts/page-editor/02-block-styles.js:708` |
| `pgRecentGet` | функція | `src/scripts/page-editor/02-block-styles.js:709` |
| `pgRecentAdd` | функція | `src/scripts/page-editor/02-block-styles.js:710` |
| `renderList` | функція | `src/scripts/page-editor/02-block-styles.js:711` |
| `renderBoardBlock` | функція | `src/scripts/page-editor/02-block-styles.js:731` |
| `renderRowBlock` | функція | `src/scripts/page-editor/02-block-styles.js:766` |
| `renumber` | функція | `src/scripts/page-editor/02-block-styles.js:783` |
| `pgPath` | масив | `src/scripts/page-editor/02-block-styles.js:785` |
| `pgResolve` | функція | `src/scripts/page-editor/02-block-styles.js:786` |
| `pgHeaStrip` | функція | `src/scripts/page-editor/02-block-styles.js:796` |
| `render` | функція | `src/scripts/page-editor/02-block-styles.js:812` |
| `fillWidgetHosts` | функція | `src/scripts/page-editor/02-block-styles.js:848` |
| `window.__pgWidgetsSync` | функція | `src/scripts/page-editor/02-block-styles.js:860` |
| `caretEnd` | функція | `src/scripts/page-editor/02-block-styles.js:866` |
| `slashCtx` | значення | `src/scripts/page-editor/02-block-styles.js:869` |
| `slash` | значення | `src/scripts/page-editor/02-block-styles.js:947` |
| `srail` | значення | `src/scripts/page-editor/02-block-styles.js:949` |
| `pgsCat` | значення | `src/scripts/page-editor/02-block-styles.js:950` |
| `pgsGotOk` | функція | `src/scripts/page-editor/02-block-styles.js:952` |
| `pgsMatch` | функція | `src/scripts/page-editor/02-block-styles.js:953` |
| `pgsHiddenN` | функція | `src/scripts/page-editor/02-block-styles.js:960` |
| `pgsShopOpen` | функція | `src/scripts/page-editor/02-block-styles.js:962` |
| `pgsFiltered` | функція | `src/scripts/page-editor/02-block-styles.js:963` |
| `buildRail` | функція | `src/scripts/page-editor/02-block-styles.js:968` |
| `buildSlash` | функція | `src/scripts/page-editor/02-block-styles.js:982` |

### `src/scripts/page-editor/03-premium-pack.js` — 65 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `pgAsk` | функція | `src/scripts/page-editor/03-premium-pack.js:20` |
| `openCondSheet` | функція | `src/scripts/page-editor/03-premium-pack.js:35` |
| `PG_BW` | обʼєкт | `src/scripts/page-editor/03-premium-pack.js:82` |
| `pgEmptyBlock` | функція | `src/scripts/page-editor/03-premium-pack.js:83` |
| `pgRowOf` | функція | `src/scripts/page-editor/03-premium-pack.js:84` |
| `pgSetCols` | функція | `src/scripts/page-editor/03-premium-pack.js:89` |
| `plToastSafe` | функція | `src/scripts/page-editor/03-premium-pack.js:117` |
| `openLayoutSheet` | функція | `src/scripts/page-editor/03-premium-pack.js:118` |
| `openHeadingStyleSheet` | функція | `src/scripts/page-editor/03-premium-pack.js:167` |
| `unanchorSlash` | функція | `src/scripts/page-editor/03-premium-pack.js:240` |
| `positionSlash` | функція | `src/scripts/page-editor/03-premium-pack.js:246` |
| `pgMenuTheme` | функція | `src/scripts/page-editor/03-premium-pack.js:282` |
| `openSlash` | функція | `src/scripts/page-editor/03-premium-pack.js:283` |
| `pgAddPending` | значення | `src/scripts/page-editor/03-premium-pack.js:292` |
| `dropPendingAdd` | функція | `src/scripts/page-editor/03-premium-pack.js:293` |
| `closeSlash` | функція | `src/scripts/page-editor/03-premium-pack.js:300` |
| `applySlash` | функція | `src/scripts/page-editor/03-premium-pack.js:302` |
| `pgFindWboard` | функція | `src/scripts/page-editor/03-premium-pack.js:384` |
| `pgDataInsert` | функція | `src/scripts/page-editor/03-premium-pack.js:388` |
| `drag` | значення | `src/scripts/page-editor/03-premium-pack.js:418` |
| `dragStale` | функція | `src/scripts/page-editor/03-premium-pack.js:426` |
| `dstart` | функція | `src/scripts/page-editor/03-premium-pack.js:427` |
| `dragBegin` | функція | `src/scripts/page-editor/03-premium-pack.js:436` |
| `dragOff` | функція | `src/scripts/page-editor/03-premium-pack.js:444` |
| `liftOn` | функція | `src/scripts/page-editor/03-premium-pack.js:450` |
| `liftOff` | функція | `src/scripts/page-editor/03-premium-pack.js:459` |
| `ghostMake` | функція | `src/scripts/page-editor/03-premium-pack.js:464` |
| `ghostMove` | функція | `src/scripts/page-editor/03-premium-pack.js:474` |
| `asRaf` | значення | `src/scripts/page-editor/03-premium-pack.js:476` |
| `pgScroller` | функція | `src/scripts/page-editor/03-premium-pack.js:477` |
| `asTick` | функція | `src/scripts/page-editor/03-premium-pack.js:482` |
| `ghostKill` | функція | `src/scripts/page-editor/03-premium-pack.js:489` |
| `clearMarks` | функція | `src/scripts/page-editor/03-premium-pack.js:490` |
| `dmove` | функція | `src/scripts/page-editor/03-premium-pack.js:492` |
| `dtrack` | функція | `src/scripts/page-editor/03-premium-pack.js:507` |
| `dend` | функція | `src/scripts/page-editor/03-premium-pack.js:535` |
| `cancelDrag` | функція | `src/scripts/page-editor/03-premium-pack.js:558` |
| `bmenu` | значення | `src/scripts/page-editor/03-premium-pack.js:689` |
| `PG_STYLES` | масив | `src/scripts/page-editor/03-premium-pack.js:692` |
| `pgStyleRow` | функція | `src/scripts/page-editor/03-premium-pack.js:693` |
| `openBmenu` | функція | `src/scripts/page-editor/03-premium-pack.js:702` |
| `lmenu` | значення | `src/scripts/page-editor/03-premium-pack.js:751` |
| `lmenuOpen` | функція | `src/scripts/page-editor/03-premium-pack.js:757` |
| `lmenuHide` | функція | `src/scripts/page-editor/03-premium-pack.js:769` |
| `lmenuClose` | функція | `src/scripts/page-editor/03-premium-pack.js:770` |
| `closeBmenu` | функція | `src/scripts/page-editor/03-premium-pack.js:780` |
| `bmRun` | функція | `src/scripts/page-editor/03-premium-pack.js:791` |
| `pgCaretOff` | функція | `src/scripts/page-editor/03-premium-pack.js:861` |
| `pgCaretAt` | функція | `src/scripts/page-editor/03-premium-pack.js:867` |
| `pgKeyOp` | значення | `src/scripts/page-editor/03-premium-pack.js:880` |
| `THKEY` | значення | `src/scripts/page-editor/03-premium-pack.js:913` |
| `applyTheme` | функція | `src/scripts/page-editor/03-premium-pack.js:914` |
| `pageThemeDefault` | функція | `src/scripts/page-editor/03-premium-pack.js:919` |
| `window.__pgThemeAuto` | функція | `src/scripts/page-editor/03-premium-pack.js:928` |
| `window.__pgThemeIsAuto` | функція | `src/scripts/page-editor/03-premium-pack.js:929` |
| `pgTitle` | значення | `src/scripts/page-editor/03-premium-pack.js:943` |
| `pgTitleCommit` | функція | `src/scripts/page-editor/03-premium-pack.js:946` |
| `addBtn` | значення | `src/scripts/page-editor/03-premium-pack.js:965` |
| `pgLastEdit` | значення | `src/scripts/page-editor/03-premium-pack.js:967` |
| `pgTrackEdit` | функція | `src/scripts/page-editor/03-premium-pack.js:970` |
| `pgAddViaMenu` | функція | `src/scripts/page-editor/03-premium-pack.js:977` |
| `pgcApi` | значення | `src/scripts/page-editor/03-premium-pack.js:992` |
| `CD_MONTHS` | масив | `src/scripts/page-editor/03-premium-pack.js:1237` |
| `cdFmt` | функція | `src/scripts/page-editor/03-premium-pack.js:1238` |
| `cdHTML` | функція | `src/scripts/page-editor/03-premium-pack.js:1243` |

### `src/scripts/page-editor/04-table.js` — 44 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `TB_TY` | обʼєкт | `src/scripts/page-editor/04-table.js:11` |
| `TB_ST` | масив | `src/scripts/page-editor/04-table.js:12` |
| `TB_MAXC` | значення | `src/scripts/page-editor/04-table.js:13` |
| `tbId` | функція | `src/scripts/page-editor/04-table.js:14` |
| `tbHasTy` | функція | `src/scripts/page-editor/04-table.js:16` |
| `tbOkId` | функція | `src/scripts/page-editor/04-table.js:17` |
| `tbCols` | функція | `src/scripts/page-editor/04-table.js:18` |
| `tbRows` | функція | `src/scripts/page-editor/04-table.js:19` |
| `tbYm` | функція | `src/scripts/page-editor/04-table.js:20` |
| `tbDays` | функція | `src/scripts/page-editor/04-table.js:21` |
| `tbFolder` | функція | `src/scripts/page-editor/04-table.js:22` |
| `tbPlanMin` | функція | `src/scripts/page-editor/04-table.js:24` |
| `tbRowDate` | функція | `src/scripts/page-editor/04-table.js:29` |
| `tbHM` | функція | `src/scripts/page-editor/04-table.js:31` |
| `tbTime` | функція | `src/scripts/page-editor/04-table.js:33` |
| `tbTimeTxt` | функція | `src/scripts/page-editor/04-table.js:36` |
| `tbPlanIdx` | функція | `src/scripts/page-editor/04-table.js:41` |
| `tbLink` | функція | `src/scripts/page-editor/04-table.js:52` |
| `tbEff` | функція | `src/scripts/page-editor/04-table.js:56` |
| `tbNum` | функція | `src/scripts/page-editor/04-table.js:72` |
| `tbFmt` | функція | `src/scripts/page-editor/04-table.js:73` |
| `tbCellUrl` | функція | `src/scripts/page-editor/04-table.js:78` |
| `tbUrlHost` | функція | `src/scripts/page-editor/04-table.js:84` |
| `tbCellHTML` | функція | `src/scripts/page-editor/04-table.js:85` |
| `tbHTML` | функція | `src/scripts/page-editor/04-table.js:104` |
| `tbTitleCol` | функція | `src/scripts/page-editor/04-table.js:145` |
| `tbBoardHTML` | функція | `src/scripts/page-editor/04-table.js:146` |
| `tbCalOpen` | значення | `src/scripts/page-editor/04-table.js:170` |
| `tbT` | функція | `src/scripts/page-editor/04-table.js:171` |
| `tbCalDayData` | функція | `src/scripts/page-editor/04-table.js:172` |
| `tbCalHTML` | функція | `src/scripts/page-editor/04-table.js:185` |
| `tbCalDayHTML` | функція | `src/scripts/page-editor/04-table.js:205` |
| `tbLoc` | функція | `src/scripts/page-editor/04-table.js:227` |
| `tbCellObj` | функція | `src/scripts/page-editor/04-table.js:228` |
| `tbSetUndo` | функція | `src/scripts/page-editor/04-table.js:230` |
| `tbRowReal` | функція | `src/scripts/page-editor/04-table.js:235` |
| `tbLinked` | функція | `src/scripts/page-editor/04-table.js:236` |
| `tbFollow` | функція | `src/scripts/page-editor/04-table.js:238` |
| `tbToast` | функція | `src/scripts/page-editor/04-table.js:239` |
| `tbCore` | функція | `src/scripts/page-editor/04-table.js:240` |
| `tbGoAt` | значення | `src/scripts/page-editor/04-table.js:269` |
| `tbTimeSheet` | функція | `src/scripts/page-editor/04-table.js:351` |
| `tbColSheet` | функція | `src/scripts/page-editor/04-table.js:378` |
| `tbCfgSheet` | функція | `src/scripts/page-editor/04-table.js:407` |

### `src/scripts/page-editor/05-fold.js` — 8 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `fdLoc` | функція | `src/scripts/page-editor/05-fold.js:5` |
| `fdOk` | функція | `src/scripts/page-editor/05-fold.js:6` |
| `fdIco` | функція | `src/scripts/page-editor/05-fold.js:7` |
| `fdHTML` | функція | `src/scripts/page-editor/05-fold.js:8` |
| `fdSet` | функція | `src/scripts/page-editor/05-fold.js:19` |
| `fdTree` | функція | `src/scripts/page-editor/05-fold.js:26` |
| `fdPick` | функція | `src/scripts/page-editor/05-fold.js:33` |
| `sbHTML` | функція | `src/scripts/page-editor/05-fold.js:51` |

### `src/scripts/page-editor/08-w-projects-hub.js` — 48 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `pgFileIc` | функція | `src/scripts/page-editor/08-w-projects-hub.js:2` |
| `cdTick` | функція | `src/scripts/page-editor/08-w-projects-hub.js:10` |
| `CAL_MONTHS` | масив | `src/scripts/page-editor/08-w-projects-hub.js:38` |
| `calWrap` | значення | `src/scripts/page-editor/08-w-projects-hub.js:39` |
| `calId` | значення | `src/scripts/page-editor/08-w-projects-hub.js:50` |
| `calYmd` | функція | `src/scripts/page-editor/08-w-projects-hub.js:51` |
| `openCal` | функція | `src/scripts/page-editor/08-w-projects-hub.js:52` |
| `closeCal` | функція | `src/scripts/page-editor/08-w-projects-hub.js:60` |
| `buildCal` | функція | `src/scripts/page-editor/08-w-projects-hub.js:61` |
| `pgUndoToast` | функція | `src/scripts/page-editor/08-w-projects-hub.js:99` |
| `PG_PREVIEW_EP` | значення | `src/scripts/page-editor/08-w-projects-hub.js:423` |
| `pgPvBusy` | обʼєкт | `src/scripts/page-editor/08-w-projects-hub.js:424` |
| `PG_ONCE_URL` | значення | `src/scripts/page-editor/08-w-projects-hub.js:426` |
| `pgPvMark` | функція | `src/scripts/page-editor/08-w-projects-hub.js:427` |
| `pgShrinkData` | функція | `src/scripts/page-editor/08-w-projects-hub.js:433` |
| `pgPreview` | функція | `src/scripts/page-editor/08-w-projects-hub.js:446` |
| `pgPickPhoto` | функція | `src/scripts/page-editor/08-w-projects-hub.js:487` |
| `PGPH_SIZES` | масив | `src/scripts/page-editor/08-w-projects-hub.js:512` |
| `pgSzBox` | значення | `src/scripts/page-editor/08-w-projects-hub.js:513` |
| `pgSzBuild` | функція | `src/scripts/page-editor/08-w-projects-hub.js:514` |
| `pgSzSync` | функція | `src/scripts/page-editor/08-w-projects-hub.js:542` |
| `pgSzClose` | функція | `src/scripts/page-editor/08-w-projects-hub.js:549` |
| `pgPhotoSizeSheet` | функція | `src/scripts/page-editor/08-w-projects-hub.js:550` |
| `pgPhotoMenu` | функція | `src/scripts/page-editor/08-w-projects-hub.js:553` |
| `pgRz` | значення | `src/scripts/page-editor/08-w-projects-hub.js:574` |
| `COVKEY` | значення | `src/scripts/page-editor/08-w-projects-hub.js:596` |
| `covers` | обʼєкт | `src/scripts/page-editor/08-w-projects-hub.js:597` |
| `covIsData` | функція | `src/scripts/page-editor/08-w-projects-hub.js:632` |
| `covStore` | функція | `src/scripts/page-editor/08-w-projects-hub.js:633` |
| `covDropImg` | функція | `src/scripts/page-editor/08-w-projects-hub.js:639` |
| `covRetryT` | значення | `src/scripts/page-editor/08-w-projects-hub.js:647` |
| `covImgUrl` | функція | `src/scripts/page-editor/08-w-projects-hub.js:648` |
| `covSaveT` | значення | `src/scripts/page-editor/08-w-projects-hub.js:658` |
| `saveCovers` | функція | `src/scripts/page-editor/08-w-projects-hub.js:659` |
| `saveCoversSoon` | функція | `src/scripts/page-editor/08-w-projects-hub.js:668` |
| `flushCovers` | функція | `src/scripts/page-editor/08-w-projects-hub.js:672` |
| `COV_GRADS` | масив | `src/scripts/page-editor/08-w-projects-hub.js:682` |
| `covEl` | значення | `src/scripts/page-editor/08-w-projects-hub.js:688` |
| `covKey` | функція | `src/scripts/page-editor/08-w-projects-hub.js:708` |
| `covMenuHTML` | функція | `src/scripts/page-editor/08-w-projects-hub.js:709` |
| `renderCover` | функція | `src/scripts/page-editor/08-w-projects-hub.js:716` |
| `covPickPhoto` | функція | `src/scripts/page-editor/08-w-projects-hub.js:748` |
| `covEdBox` | значення | `src/scripts/page-editor/08-w-projects-hub.js:791` |
| `covEdState` | функція | `src/scripts/page-editor/08-w-projects-hub.js:792` |
| `covEdSync` | функція | `src/scripts/page-editor/08-w-projects-hub.js:798` |
| `covEdBuild` | функція | `src/scripts/page-editor/08-w-projects-hub.js:811` |
| `covEdOpen` | функція | `src/scripts/page-editor/08-w-projects-hub.js:865` |
| `covEdClose` | функція | `src/scripts/page-editor/08-w-projects-hub.js:866` |

### `src/scripts/page-editor/08b-rich-text.js` — 102 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `rbBar` | значення | `src/scripts/page-editor/08b-rich-text.js:7` |
| `RB_BTN` | масив | `src/scripts/page-editor/08b-rich-text.js:9` |
| `rbPhone` | функція | `src/scripts/page-editor/08b-rich-text.js:14` |
| `rbField` | функція | `src/scripts/page-editor/08b-rich-text.js:16` |
| `rbIsPgc` | функція | `src/scripts/page-editor/08b-rich-text.js:25` |
| `pgcShown` | функція | `src/scripts/page-editor/08b-rich-text.js:27` |
| `rbDock` | функція | `src/scripts/page-editor/08b-rich-text.js:29` |
| `rbHide` | функція | `src/scripts/page-editor/08b-rich-text.js:35` |
| `rbPlace` | функція | `src/scripts/page-editor/08b-rich-text.js:36` |
| `rbSync` | функція | `src/scripts/page-editor/08b-rich-text.js:58` |
| `rbSave` | функція | `src/scripts/page-editor/08b-rich-text.js:76` |
| `rbDo` | функція | `src/scripts/page-editor/08b-rich-text.js:85` |
| `rbMark` | функція | `src/scripts/page-editor/08b-rich-text.js:104` |
| `rbUrl` | функція | `src/scripts/page-editor/08b-rich-text.js:115` |
| `range` | значення | `src/scripts/page-editor/08b-rich-text.js:135` |
| `br` | значення | `src/scripts/page-editor/08b-rich-text.js:157` |
| `lc` | значення | `src/scripts/page-editor/08b-rich-text.js:164` |
| `s` | значення | `src/scripts/page-editor/08b-rich-text.js:166` |
| `keepMarks` | значення | `src/scripts/page-editor/08b-rich-text.js:168` |
| `src` | значення | `src/scripts/page-editor/08b-rich-text.js:169` |
| `id` | значення | `src/scripts/page-editor/08b-rich-text.js:172` |
| `isList` | значення | `src/scripts/page-editor/08b-rich-text.js:173` |
| `ov` | значення | `src/scripts/page-editor/08b-rich-text.js:176` |
| `out` | значення | `src/scripts/page-editor/08b-rich-text.js:183` |
| `close` | функція | `src/scripts/page-editor/08b-rich-text.js:184` |
| `key` | функція | `src/scripts/page-editor/08b-rich-text.js:186` |
| `mo` | обʼєкт | `src/scripts/page-editor/08b-rich-text.js:189` |
| `SYS` | значення | `src/scripts/page-editor/08b-rich-text.js:191` |
| `txt` | значення | `src/scripts/page-editor/08b-rich-text.js:199` |
| `o` | значення | `src/scripts/page-editor/08b-rich-text.js:203` |
| `clean` | функція | `src/scripts/page-editor/08b-rich-text.js:205` |
| `items` | значення | `src/scripts/page-editor/08b-rich-text.js:206` |
| `text` | значення | `src/scripts/page-editor/08b-rich-text.js:207` |
| `A` | значення | `src/scripts/page-editor/08b-rich-text.js:211` |
| `lc` | значення | `src/scripts/page-editor/08b-rich-text.js:222` |
| `arr` | значення | `src/scripts/page-editor/08b-rich-text.js:223` |
| `isList` | значення | `src/scripts/page-editor/08b-rich-text.js:224` |
| `after` | значення | `src/scripts/page-editor/08b-rich-text.js:240` |
| `lc` | значення | `src/scripts/page-editor/08b-rich-text.js:265` |
| `br` | значення | `src/scripts/page-editor/08b-rich-text.js:269` |
| `el` | значення | `src/scripts/page-editor/08b-rich-text.js:286` |
| `lc` | значення | `src/scripts/page-editor/08b-rich-text.js:287` |
| `h` | значення | `src/scripts/page-editor/08b-rich-text.js:288` |
| `el` | значення | `src/scripts/page-editor/08b-rich-text.js:294` |
| `k` | значення | `src/scripts/page-editor/08b-rich-text.js:295` |
| `el` | значення | `src/scripts/page-editor/08b-rich-text.js:306` |
| `lc` | значення | `src/scripts/page-editor/08b-rich-text.js:307` |
| `raw` | значення | `src/scripts/page-editor/08b-rich-text.js:308` |
| `el` | значення | `src/scripts/page-editor/08b-rich-text.js:321` |
| `lc` | значення | `src/scripts/page-editor/08b-rich-text.js:322` |
| `cd` | значення | `src/scripts/page-editor/08b-rich-text.js:323` |
| `html` | значення | `src/scripts/page-editor/08b-rich-text.js:325` |
| `marks` | значення | `src/scripts/page-editor/08b-rich-text.js:328` |
| `ch` | значення | `src/scripts/page-editor/08b-rich-text.js:338` |
| `a` | значення | `src/scripts/page-editor/08b-rich-text.js:340` |
| `ce` | значення | `src/scripts/page-editor/08b-rich-text.js:341` |
| `u` | значення | `src/scripts/page-editor/08b-rich-text.js:342` |
| `q` | значення | `src/scripts/page-editor/08b-rich-text.js:363` |
| `rec` | значення | `src/scripts/page-editor/08b-rich-text.js:370` |
| `secs` | значення | `src/scripts/page-editor/08b-rich-text.js:371` |
| `nn` | значення | `src/scripts/page-editor/08b-rich-text.js:372` |
| `hid` | значення | `src/scripts/page-editor/08b-rich-text.js:373` |
| `list` | значення | `src/scripts/page-editor/08b-rich-text.js:382` |
| `vv` | значення | `src/scripts/page-editor/08b-rich-text.js:396` |
| `h` | значення | `src/scripts/page-editor/08b-rich-text.js:397` |
| `b` | значення | `src/scripts/page-editor/08b-rich-text.js:401` |
| `plus` | значення | `src/scripts/page-editor/08b-rich-text.js:402` |
| `b` | значення | `src/scripts/page-editor/08b-rich-text.js:429` |
| `nb` | обʼєкт | `src/scripts/page-editor/08b-rich-text.js:436` |
| `s` | значення | `src/scripts/page-editor/08b-rich-text.js:451` |
| `pgc` | значення | `src/scripts/page-editor/08b-rich-text.js:452` |
| `phone` | значення | `src/scripts/page-editor/08b-rich-text.js:455` |
| `box` | значення | `src/scripts/page-editor/08b-rich-text.js:457` |
| `more` | значення | `src/scripts/page-editor/08b-rich-text.js:462` |
| `el` | значення | `src/scripts/page-editor/08b-rich-text.js:479` |
| `lim` | значення | `src/scripts/page-editor/08b-rich-text.js:480` |
| `d` | значення | `src/scripts/page-editor/08b-rich-text.js:481` |
| `cb` | значення | `src/scripts/page-editor/08b-rich-text.js:488` |
| `more` | значення | `src/scripts/page-editor/08b-rich-text.js:489` |
| `head` | значення | `src/scripts/page-editor/08b-rich-text.js:502` |
| `sty` | значення | `src/scripts/page-editor/08b-rich-text.js:509` |
| `sel` | значення | `src/scripts/page-editor/08b-rich-text.js:510` |
| `b` | значення | `src/scripts/page-editor/08b-rich-text.js:523` |
| `el` | значення | `src/scripts/page-editor/08b-rich-text.js:524` |
| `a` | значення | `src/scripts/page-editor/08b-rich-text.js:528` |
| `el` | значення | `src/scripts/page-editor/08b-rich-text.js:551` |
| `r` | значення | `src/scripts/page-editor/08b-rich-text.js:552` |
| `w0` | значення | `src/scripts/page-editor/08b-rich-text.js:553` |
| `n` | значення | `src/scripts/page-editor/08b-rich-text.js:554` |
| `el` | значення | `src/scripts/page-editor/08b-rich-text.js:564` |
| `lc` | значення | `src/scripts/page-editor/08b-rich-text.js:566` |
| `el` | значення | `src/scripts/page-editor/08b-rich-text.js:573` |
| `r` | значення | `src/scripts/page-editor/08b-rich-text.js:574` |
| `IN` | значення | `src/scripts/page-editor/08b-rich-text.js:578` |
| `pv` | значення | `src/scripts/page-editor/08b-rich-text.js:581` |
| `nx` | значення | `src/scripts/page-editor/08b-rich-text.js:582` |
| `t` | значення | `src/scripts/page-editor/08b-rich-text.js:583` |
| `vv` | значення | `src/scripts/page-editor/08b-rich-text.js:599` |
| `cap` | значення | `src/scripts/page-editor/08b-rich-text.js:600` |
| `moved` | функція | `src/scripts/page-editor/08b-rich-text.js:603` |
| `b` | значення | `src/scripts/page-editor/08b-rich-text.js:614` |
| `k` | значення | `src/scripts/page-editor/08b-rich-text.js:615` |

### `src/scripts/page-editor/09-open-page.js` — 1 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `fid` | значення | `src/scripts/page-editor/09-open-page.js:19` |

### `src/scripts/page-editor/10-mic.js` — 13 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `el` | значення | `src/scripts/page-editor/10-mic.js:26` |
| `ins` | значення | `src/scripts/page-editor/10-mic.js:55` |
| `cur` | значення | `src/scripts/page-editor/10-mic.js:57` |
| `v` | значення | `src/scripts/page-editor/10-mic.js:59` |
| `add` | значення | `src/scripts/page-editor/10-mic.js:60` |
| `el` | значення | `src/scripts/page-editor/10-mic.js:78` |
| `before` | значення | `src/scripts/page-editor/10-mic.js:89` |
| `needSpace` | значення | `src/scripts/page-editor/10-mic.js:90` |
| `ok` | значення | `src/scripts/page-editor/10-mic.js:93` |
| `mime` | значення | `src/scripts/page-editor/10-mic.js:132` |
| `chunks` | масив | `src/scripts/page-editor/10-mic.js:138` |
| `startedAt` | значення | `src/scripts/page-editor/10-mic.js:139` |
| `field` | значення | `src/scripts/page-editor/10-mic.js:184` |

### `src/web/consent.js` — 41 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `SB_URL` | значення | `src/web/consent.js:21` |
| `SB_KEY` | значення | `src/web/consent.js:22` |
| `KEEP_KEY` | значення | `src/web/consent.js:24` |
| `KEEP_MS` | значення | `src/web/consent.js:25` |
| `ID_RE` | значення | `src/web/consent.js:26` |
| `BACK_OK` | масив | `src/web/consent.js:29` |
| `SCOPE_OK` | масив | `src/web/consent.js:37` |
| `ARM_MS` | значення | `src/web/consent.js:38` |
| `PAGE` | значення | `src/web/consent.js:41` |
| `TEXT` | обʼєкт | `src/web/consent.js:43` |
| `read` | функція | `src/web/consent.js:128` |
| `write` | функція | `src/web/consent.js:129` |
| `lang` | значення | `src/web/consent.js:132` |
| `T` | значення | `src/web/consent.js:134` |
| `card` | значення | `src/web/consent.js:141` |
| `el` | функція | `src/web/consent.js:143` |
| `paint` | функція | `src/web/consent.js:149` |
| `button` | функція | `src/web/consent.js:155` |
| `list` | функція | `src/web/consent.js:161` |
| `message` | функція | `src/web/consent.js:166` |
| `requestId` | функція | `src/web/consent.js:174` |
| `forget` | функція | `src/web/consent.js:184` |
| `aid` | значення | `src/web/consent.js:186` |
| `sb` | значення | `src/web/consent.js:187` |
| `busy` | значення | `src/web/consent.js:188` |
| `cloud` | функція | `src/web/consent.js:193` |
| `armed` | значення | `src/web/consent.js:203` |
| `arm` | функція | `src/web/consent.js:204` |
| `rearm` | функція | `src/web/consent.js:209` |
| `appName` | функція | `src/web/consent.js:214` |
| `safeUrl` | функція | `src/web/consent.js:221` |
| `showStrange` | функція | `src/web/consent.js:228` |
| `leave` | функція | `src/web/consent.js:229` |
| `showEmpty` | функція | `src/web/consent.js:240` |
| `showCloudError` | функція | `src/web/consent.js:245` |
| `showGone` | функція | `src/web/consent.js:246` |
| `showSignIn` | функція | `src/web/consent.js:248` |
| `account` | функція | `src/web/consent.js:269` |
| `showConsent` | функція | `src/web/consent.js:275` |
| `showAgain` | функція | `src/web/consent.js:321` |
| `start` | функція | `src/web/consent.js:329` |

### `src/web/sw.js` — 9 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `VERSION` | значення | `src/web/sw.js:9` |
| `CACHE` | значення | `src/web/sw.js:10` |
| `INDEX` | значення | `src/web/sw.js:13` |
| `PRECACHE` | масив | `src/web/sw.js:14` |
| `NAV_WAIT` | значення | `src/web/sw.js:22` |
| `NAV_ABORT` | значення | `src/web/sw.js:23` |
| `stamp` | функція | `src/web/sw.js:42` |
| `keepIndex` | функція | `src/web/sw.js:47` |
| `navigate` | функція | `src/web/sw.js:54` |

### `tools/blockcheck.mjs` — 6 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `SRC` | значення | `tools/blockcheck.mjs:24` |
| `lit` | функція | `tools/blockcheck.mjs:29` |
| `bad` | масив | `tools/blockcheck.mjs:48` |
| `reg` | обʼєкт | `tools/blockcheck.mjs:63` |
| `catIds` | функція | `tools/blockcheck.mjs:79` |
| `shopKeys` | обʼєкт | `tools/blockcheck.mjs:86` |

### `tools/i18n-check.js` — 12 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `fs` | значення | `tools/i18n-check.js:6` |
| `CORE` | значення | `tools/i18n-check.js:7` |
| `bad` | масив | `tools/i18n-check.js:8` |
| `sb` | обʼєкт | `tools/i18n-check.js:11` |
| `i18n` | значення | `tools/i18n-check.js:18` |
| `eq` | функція | `tools/i18n-check.js:22` |
| `U` | функція | `tools/i18n-check.js:23` |
| `L` | значення | `tools/i18n-check.js:43` |
| `used` | обʼєкт | `tools/i18n-check.js:46` |
| `SCR` | значення | `tools/i18n-check.js:47` |
| `html` | значення | `tools/i18n-check.js:57` |
| `reT` | значення | `tools/i18n-check.js:58` |

### `tools/make-icon.js` — 5 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `fs` | значення | `tools/make-icon.js:4` |
| `path` | значення | `tools/make-icon.js:5` |
| `SIZE` | значення | `tools/make-icon.js:7` |
| `OUT` | значення | `tools/make-icon.js:8` |
| `HTML` | значення | `tools/make-icon.js:11` |

### `tools/mcp-blocks.mjs` — 16 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `SRC` | значення | `tools/mcp-blocks.mjs:24` |
| `WORKER` | значення | `tools/mcp-blocks.mjs:25` |
| `lit` | функція | `tools/mcp-blocks.mjs:28` |
| `TXT` | значення | `tools/mcp-blocks.mjs:49` |
| `SHAPE` | обʼєкт | `tools/mcp-blocks.mjs:50` |
| `WG` | значення | `tools/mcp-blocks.mjs:71` |
| `WIDGET_ADD` | значення | `tools/mcp-blocks.mjs:72` |
| `WIDGET` | значення | `tools/mcp-blocks.mjs:73` |
| `build` | функція | `tools/mcp-blocks.mjs:75` |
| `START` | значення | `tools/mcp-blocks.mjs:95` |
| `END` | значення | `tools/mcp-blocks.mjs:96` |
| `render` | функція | `tools/mcp-blocks.mjs:97` |
| `want` | значення | `tools/mcp-blocks.mjs:103` |
| `src` | значення | `tools/mcp-blocks.mjs:104` |
| `a` | значення | `tools/mcp-blocks.mjs:105` |
| `have` | значення | `tools/mcp-blocks.mjs:107` |

### `tools/scriptcheck.js` — 12 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `fs` | значення | `tools/scriptcheck.js:13` |
| `ROOT` | значення | `tools/scriptcheck.js:15` |
| `file` | значення | `tools/scriptcheck.js:16` |
| `html` | значення | `tools/scriptcheck.js:17` |
| `rel` | значення | `tools/scriptcheck.js:18` |
| `scripts` | функція | `tools/scriptcheck.js:22` |
| `srcFiles` | функція | `tools/scriptcheck.js:43` |
| `hint` | функція | `tools/scriptcheck.js:52` |
| `lines` | значення | `tools/scriptcheck.js:59` |
| `ctx` | значення | `tools/scriptcheck.js:60` |
| `blocks` | значення | `tools/scriptcheck.js:66` |
| `bad` | значення | `tools/scriptcheck.js:67` |

### `tools/shots.js` — 18 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `path` | значення | `tools/shots.js:12` |
| `args` | значення | `tools/shots.js:14` |
| `quick` | значення | `tools/shots.js:15` |
| `outI` | значення | `tools/shots.js:16` |
| `target` | функція | `tools/shots.js:17` |
| `stamp` | функція | `tools/shots.js:18` |
| `out` | значення | `tools/shots.js:20` |
| `SCREENS` | масив | `tools/shots.js:23` |
| `RUNS` | значення | `tools/shots.js:27` |
| `sleep` | функція | `tools/shots.js:31` |
| `METRICS` | функція | `tools/shots.js:35` |
| `vis` | функція | `tools/shots.js:36` |
| `cls` | функція | `tools/shots.js:38` |
| `small` | масив | `tools/shots.js:39` |
| `r` | значення | `tools/shots.js:41` |
| `hit` | функція | `tools/shots.js:42` |
| `up` | значення | `tools/shots.js:45` |
| `zoom` | масив | `tools/shots.js:48` |

### `tools/smoke.js` — 5 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `path` | значення | `tools/smoke.js:7` |
| `target` | функція | `tools/smoke.js:9` |
| `SCREENS` | масив | `tools/smoke.js:11` |
| `NOISE` | значення | `tools/smoke.js:14` |
| `errors` | масив | `tools/smoke.js:15` |

### `tools/sync-fake-cloud.js` — 36 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `fs` | значення | `tools/sync-fake-cloud.js:14` |
| `os` | значення | `tools/sync-fake-cloud.js:15` |
| `path` | значення | `tools/sync-fake-cloud.js:16` |
| `sleep` | функція | `tools/sync-fake-cloud.js:19` |
| `jsonbOrder` | функція | `tools/sync-fake-cloud.js:21` |
| `likeRe` | функція | `tools/sync-fake-cloud.js:31` |
| `createCloud` | функція | `tools/sync-fake-cloud.js:33` |
| `PRELOAD` | значення | `tools/sync-fake-cloud.js:200` |
| `CFG` | значення | `tools/sync-fake-cloud.js:202` |
| `realNow` | значення | `tools/sync-fake-cloud.js:205` |
| `off` | значення | `tools/sync-fake-cloud.js:206` |
| `window.__testClock` | обʼєкт | `tools/sync-fake-cloud.js:208` |
| `harness` | функція | `tools/sync-fake-cloud.js:214` |
| `window.__testOffline` | функція | `tools/sync-fake-cloud.js:215` |
| `Q` | функція | `tools/sync-fake-cloud.js:216` |
| `r` | обʼєкт | `tools/sync-fake-cloud.js:217` |
| `p` | значення | `tools/sync-fake-cloud.js:218` |
| `api` | обʼєкт | `tools/sync-fake-cloud.js:219` |
| `px` | обʼєкт | `tools/sync-fake-cloud.js:235` |
| `msg` | значення | `tools/sync-fake-cloud.js:237` |
| `session` | значення | `tools/sync-fake-cloud.js:242` |
| `auth` | обʼєкт | `tools/sync-fake-cloud.js:245` |
| `window.supabase` | обʼєкт | `tools/sync-fake-cloud.js:252` |
| `REST` | значення | `tools/sync-fake-cloud.js:259` |
| `realFetch` | значення | `tools/sync-fake-cloud.js:260` |
| `reply` | функція | `tools/sync-fake-cloud.js:261` |
| `bad` | функція | `tools/sync-fake-cloud.js:262` |
| `window.fetch` | функція | `tools/sync-fake-cloud.js:263` |
| `u` | значення | `tools/sync-fake-cloud.js:264` |
| `m` | значення | `tools/sync-fake-cloud.js:267` |
| `r` | обʼєкт | `tools/sync-fake-cloud.js:268` |
| `qs` | значення | `tools/sync-fake-cloud.js:269` |
| `eq` | значення | `tools/sync-fake-cloud.js:271` |
| `k` | значення | `tools/sync-fake-cloud.js:272` |
| `body` | значення | `tools/sync-fake-cloud.js:278` |
| `writePreload` | функція | `tools/sync-fake-cloud.js:295` |

### `tools/test-ai-usage.mjs` — 18 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `ROOT` | значення | `tools/test-ai-usage.mjs:25` |
| `sql` | функція | `tools/test-ai-usage.mjs:26` |
| `pass` | значення | `tools/test-ai-usage.mjs:37` |
| `ok` | функція | `tools/test-ai-usage.mjs:38` |
| `STUBS` | значення | `tools/test-ai-usage.mjs:43` |
| `TODAY` | значення | `tools/test-ai-usage.mjs:52` |
| `fresh` | функція | `tools/test-ai-usage.mjs:54` |
| `U` | функція | `tools/test-ai-usage.mjs:59` |
| `who` | функція | `tools/test-ai-usage.mjs:60` |
| `addUser` | функція | `tools/test-ai-usage.mjs:65` |
| `row` | функція | `tools/test-ai-usage.mjs:73` |
| `use` | функція | `tools/test-ai-usage.mjs:79` |
| `cfg` | функція | `tools/test-ai-usage.mjs:83` |
| `err` | функція | `tools/test-ai-usage.mjs:87` |
| `code` | функція | `tools/test-ai-usage.mjs:88` |
| `asRole` | функція | `tools/test-ai-usage.mjs:89` |
| `lastRow` | функція | `tools/test-ai-usage.mjs:93` |
| `one` | функція | `tools/test-ai-usage.mjs:94` |

### `tools/test-capacity.mjs` — 16 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `src` | значення | `tools/test-capacity.mjs:3` |
| `fail` | функція | `tools/test-capacity.mjs:4` |
| `ymd` | функція | `tools/test-capacity.mjs:5` |
| `make` | функція | `tools/test-capacity.mjs:6` |
| `blk` | функція | `tools/test-capacity.mjs:10` |
| `D` | значення | `tools/test-capacity.mjs:12` |
| `p` | обʼєкт | `tools/test-capacity.mjs:13` |
| `goals` | масив | `tools/test-capacity.mjs:14` |
| `C` | значення | `tools/test-capacity.mjs:15` |
| `st` | значення | `tools/test-capacity.mjs:25` |
| `s` | значення | `tools/test-capacity.mjs:31` |
| `busy` | обʼєкт | `tools/test-capacity.mjs:38` |
| `p2` | обʼєкт | `tools/test-capacity.mjs:42` |
| `C2` | значення | `tools/test-capacity.mjs:43` |
| `mv` | значення | `tools/test-capacity.mjs:44` |
| `C3` | значення | `tools/test-capacity.mjs:48` |

### `tools/test-migrations.js` — 58 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `fs` | значення | `tools/test-migrations.js:26` |
| `os` | значення | `tools/test-migrations.js:27` |
| `path` | значення | `tools/test-migrations.js:28` |
| `target` | функція | `tools/test-migrations.js:31` |
| `SB_TOKEN_KEY` | значення | `tools/test-migrations.js:34` |
| `FLAGS` | масив | `tools/test-migrations.js:36` |
| `WAIT` | значення | `tools/test-migrations.js:39` |
| `T0` | значення | `tools/test-migrations.js:41` |
| `PNG` | значення | `tools/test-migrations.js:42` |
| `W` | функція | `tools/test-migrations.js:44` |
| `LEGACY` | обʼєкт | `tools/test-migrations.js:46` |
| `POSTMIG` | значення | `tools/test-migrations.js:82` |
| `fakeSession` | функція | `tools/test-migrations.js:98` |
| `problems` | масив | `tools/test-migrations.js:106` |
| `bad` | функція | `tools/test-migrations.js:107` |
| `sleep` | функція | `tools/test-migrations.js:108` |
| `errors` | масив | `tools/test-migrations.js:109` |
| `blank` | значення | `tools/test-migrations.js:117` |
| `makeWin` | функція | `tools/test-migrations.js:120` |
| `seed` | функція | `tools/test-migrations.js:133` |
| `start` | функція | `tools/test-migrations.js:137` |
| `snap` | функція | `tools/test-migrations.js:138` |
| `js` | функція | `tools/test-migrations.js:140` |
| `diff` | функція | `tools/test-migrations.js:141` |
| `isStore` | функція | `tools/test-migrations.js:151` |
| `dataOf` | функція | `tools/test-migrations.js:152` |
| `scenarioA` | функція | `tools/test-migrations.js:154` |
| `scenarioP` | функція | `tools/test-migrations.js:223` |
| `NP` | обʼєкт | `tools/test-migrations.js:264` |
| `nativePreload` | значення | `tools/test-migrations.js:273` |
| `call` | функція | `tools/test-migrations.js:275` |
| `MARK` | значення | `tools/test-migrations.js:279` |
| `scenarioN` | функція | `tools/test-migrations.js:281` |
| `scenarioSilent` | функція | `tools/test-migrations.js:325` |
| `CLOUDS` | обʼєкт | `tools/test-migrations.js:367` |
| `CLOUD_OF` | обʼєкт | `tools/test-migrations.js:368` |
| `CLOUD_USER` | обʼєкт | `tools/test-migrations.js:369` |
| `likeRe` | функція | `tools/test-migrations.js:370` |
| `cloudQuery` | функція | `tools/test-migrations.js:371` |
| `cloudPreload` | значення | `tools/test-migrations.js:412` |
| `call` | функція | `tools/test-migrations.js:414` |
| `cfg` | значення | `tools/test-migrations.js:415` |
| `wait` | функція | `tools/test-migrations.js:416` |
| `qb` | функція | `tools/test-migrations.js:417` |
| `st` | обʼєкт | `tools/test-migrations.js:418` |
| `b` | обʼєкт | `tools/test-migrations.js:419` |
| `session` | функція | `tools/test-migrations.js:436` |
| `window.supabase` | обʼєкт | `tools/test-migrations.js:437` |
| `makeCloudWin` | функція | `tools/test-migrations.js:446` |
| `cloudRowsFrom` | функція | `tools/test-migrations.js:462` |
| `cloudVal` | функція | `tools/test-migrations.js:472` |
| `ymdLocal` | функція | `tools/test-migrations.js:473` |
| `scenarioR1` | функція | `tools/test-migrations.js:481` |
| `scenarioR2` | функція | `tools/test-migrations.js:521` |
| `scenarioR3` | функція | `tools/test-migrations.js:554` |
| `scenarioR4` | функція | `tools/test-migrations.js:649` |
| `scenarioR5` | функція | `tools/test-migrations.js:713` |
| `ONLY` | функція | `tools/test-migrations.js:744` |

### `tools/test-month.js` — 7 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `fs` | значення | `tools/test-month.js:18` |
| `path` | значення | `tools/test-month.js:19` |
| `target` | функція | `tools/test-month.js:22` |
| `WAIT` | значення | `tools/test-month.js:23` |
| `sleep` | функція | `tools/test-month.js:24` |
| `errors` | масив | `tools/test-month.js:25` |
| `pageMain` | функція | `tools/test-month.js:32` |

### `tools/test-oauth-lock.mjs` — 26 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `ROOT` | значення | `tools/test-oauth-lock.mjs:26` |
| `storage` | значення | `tools/test-oauth-lock.mjs:27` |
| `SB_URL` | значення | `tools/test-oauth-lock.mjs:28` |
| `SB_KEY` | значення | `tools/test-oauth-lock.mjs:29` |
| `envFile` | значення | `tools/test-oauth-lock.mjs:32` |
| `env` | обʼєкт | `tools/test-oauth-lock.mjs:33` |
| `need` | функція | `tools/test-oauth-lock.mjs:40` |
| `CLIENT` | значення | `tools/test-oauth-lock.mjs:42` |
| `BACK` | значення | `tools/test-oauth-lock.mjs:44` |
| `pass` | значення | `tools/test-oauth-lock.mjs:46` |
| `check` | функція | `tools/test-oauth-lock.mjs:47` |
| `info` | функція | `tools/test-oauth-lock.mjs:48` |
| `enc` | значення | `tools/test-oauth-lock.mjs:49` |
| `b64u` | функція | `tools/test-oauth-lock.mjs:50` |
| `claimsOf` | функція | `tools/test-oauth-lock.mjs:51` |
| `short` | функція | `tools/test-oauth-lock.mjs:52` |
| `call` | функція | `tools/test-oauth-lock.mjs:54` |
| `signIn` | функція | `tools/test-oauth-lock.mjs:65` |
| `rest` | функція | `tools/test-oauth-lock.mjs:70` |
| `denied` | функція | `tools/test-oauth-lock.mjs:78` |
| `authorize` | функція | `tools/test-oauth-lock.mjs:82` |
| `tokenFor` | функція | `tools/test-oauth-lock.mjs:92` |
| `PNG1` | значення | `tools/test-oauth-lock.mjs:114` |
| `KEY` | значення | `tools/test-oauth-lock.mjs:115` |
| `OPEN` | значення | `tools/test-oauth-lock.mjs:116` |
| `mine` | значення | `tools/test-oauth-lock.mjs:122` |

### `tools/test-rls.mjs` — 16 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `ROOT` | значення | `tools/test-rls.mjs:20` |
| `storage` | значення | `tools/test-rls.mjs:21` |
| `SB_URL` | значення | `tools/test-rls.mjs:22` |
| `SB_KEY` | значення | `tools/test-rls.mjs:23` |
| `envFile` | значення | `tools/test-rls.mjs:26` |
| `env` | обʼєкт | `tools/test-rls.mjs:27` |
| `need` | функція | `tools/test-rls.mjs:34` |
| `pass` | значення | `tools/test-rls.mjs:37` |
| `check` | функція | `tools/test-rls.mjs:38` |
| `signIn` | функція | `tools/test-rls.mjs:44` |
| `rest` | функція | `tools/test-rls.mjs:53` |
| `enc` | значення | `tools/test-rls.mjs:61` |
| `denied` | функція | `tools/test-rls.mjs:62` |
| `KEY` | значення | `tools/test-rls.mjs:64` |
| `onA` | значення | `tools/test-rls.mjs:72` |
| `readA` | функція | `tools/test-rls.mjs:73` |

### `tools/test-start-core.js` — 8 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `fs` | значення | `tools/test-start-core.js:4` |
| `src` | значення | `tools/test-start-core.js:5` |
| `win` | обʼєкт | `tools/test-start-core.js:6` |
| `ctx` | обʼєкт | `tools/test-start-core.js:7` |
| `parse` | значення | `tools/test-start-core.js:13` |
| `bad` | значення | `tools/test-start-core.js:15` |
| `yes` | функція | `tools/test-start-core.js:16` |
| `no` | функція | `tools/test-start-core.js:18` |

### `tools/test-sync.js` — 56 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `fs` | значення | `tools/test-sync.js:21` |
| `os` | значення | `tools/test-sync.js:22` |
| `path` | значення | `tools/test-sync.js:23` |
| `argv` | значення | `tools/test-sync.js:28` |
| `opt` | обʼєкт | `tools/test-sync.js:29` |
| `CALLER` | значення | `tools/test-sync.js:39` |
| `target` | значення | `tools/test-sync.js:40` |
| `KNOWN` | обʼєкт | `tools/test-sync.js:52` |
| `FLAGS` | масив | `tools/test-sync.js:58` |
| `LOCAL_SEED` | значення | `tools/test-sync.js:61` |
| `NOISE` | значення | `tools/test-sync.js:63` |
| `MARK_RE` | значення | `tools/test-sync.js:64` |
| `sleep` | функція | `tools/test-sync.js:66` |
| `isWrite` | функція | `tools/test-sync.js:68` |
| `HarnessError` | клас | `tools/test-sync.js:69` |
| `harness` | функція | `tools/test-sync.js:70` |
| `UD` | значення | `tools/test-sync.js:76` |
| `cloud` | значення | `tools/test-sync.js:80` |
| `PRE` | значення | `tools/test-sync.js:81` |
| `blank` | значення | `tools/test-sync.js:82` |
| `done` | функція | `tools/test-sync.js:85` |
| `seedCloud` | функція | `tools/test-sync.js:92` |
| `READY_OK` | значення | `tools/test-sync.js:140` |
| `READY_SILENT` | значення | `tools/test-sync.js:144` |
| `makeDevice` | функція | `tools/test-sync.js:147` |
| `uidN` | значення | `tools/test-sync.js:252` |
| `makeCtx` | функція | `tools/test-sync.js:253` |
| `GLOBALS` | масив | `tools/test-sync.js:319` |
| `T4` | функція | `tools/test-sync.js:322` |
| `S0` | функція | `tools/test-sync.js:346` |
| `S1` | функція | `tools/test-sync.js:366` |
| `S2` | функція | `tools/test-sync.js:388` |
| `S3` | функція | `tools/test-sync.js:401` |
| `S4` | функція | `tools/test-sync.js:429` |
| `S5` | функція | `tools/test-sync.js:448` |
| `S5b` | функція | `tools/test-sync.js:464` |
| `S6` | функція | `tools/test-sync.js:482` |
| `S7` | функція | `tools/test-sync.js:501` |
| `S8` | функція | `tools/test-sync.js:519` |
| `S9` | функція | `tools/test-sync.js:537` |
| `PREFLIGHT` | функція | `tools/test-sync.js:554` |
| `S2b` | функція | `tools/test-sync.js:557` |
| `S10` | функція | `tools/test-sync.js:574` |
| `S11` | функція | `tools/test-sync.js:589` |
| `S12` | функція | `tools/test-sync.js:603` |
| `S12b` | функція | `tools/test-sync.js:620` |
| `S13` | функція | `tools/test-sync.js:639` |
| `S14` | функція | `tools/test-sync.js:661` |
| `S14b` | функція | `tools/test-sync.js:685` |
| `SG` | функція | `tools/test-sync.js:702` |
| `SCENARIOS` | масив | `tools/test-sync.js:734` |
| `timeline` | функція | `tools/test-sync.js:741` |
| `classify` | функція | `tools/test-sync.js:751` |
| `runOne` | функція | `tools/test-sync.js:760` |
| `TITLE` | обʼєкт | `tools/test-sync.js:824` |
| `BUGS` | обʼєкт | `tools/test-sync.js:850` |

### `worker/flow-ai-worker.js` — 58 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `MODEL_ALIAS` | обʼєкт | `worker/flow-ai-worker.js:22` |
| `MODELS` | обʼєкт | `worker/flow-ai-worker.js:38` |
| `MODEL_DEFAULT` | значення | `worker/flow-ai-worker.js:52` |
| `EFFORTS` | масив | `worker/flow-ai-worker.js:54` |
| `OPUS_MODELS` | масив | `worker/flow-ai-worker.js:60` |
| `MAX_TOKENS_CAP` | значення | `worker/flow-ai-worker.js:65` |
| `ORIGINS_DEFAULT` | масив | `worker/flow-ai-worker.js:87` |
| `originAllowed` | функція | `worker/flow-ai-worker.js:95` |
| `RATE_WINDOW_MS` | значення | `worker/flow-ai-worker.js:113` |
| `RATE_PER_MIN_DEFAULT` | значення | `worker/flow-ai-worker.js:114` |
| `rateHits` | обʼєкт | `worker/flow-ai-worker.js:115` |
| `ipKey` | функція | `worker/flow-ai-worker.js:121` |
| `rateWait` | функція | `worker/flow-ai-worker.js:134` |
| `AUTH_TTL_MS` | значення | `worker/flow-ai-worker.js:158` |
| `authSeen` | обʼєкт | `worker/flow-ai-worker.js:159` |
| `isThirdPartyToken` | функція | `worker/flow-ai-worker.js:168` |
| `authProblem` | функція | `worker/flow-ai-worker.js:180` |
| `GUEST_WINDOW_MS` | значення | `worker/flow-ai-worker.js:236` |
| `GUEST_PER_DAY_MAX` | значення | `worker/flow-ai-worker.js:237` |
| `GUEST_CAP` | обʼєкт | `worker/flow-ai-worker.js:238` |
| `GUEST_ALL_PER_DAY` | значення | `worker/flow-ai-worker.js:239` |
| `GUEST_BODY_MAX` | значення | `worker/flow-ai-worker.js:240` |
| `GUEST_AUDIO_MAX` | значення | `worker/flow-ai-worker.js:241` |
| `GUEST_IPS_MAX` | значення | `worker/flow-ai-worker.js:242` |
| `GUEST_OVER_TEXT` | значення | `worker/flow-ai-worker.js:243` |
| `guestHits` | обʼєкт | `worker/flow-ai-worker.js:244` |
| `guestAll` | обʼєкт | `worker/flow-ai-worker.js:245` |
| `guestSwept` | значення | `worker/flow-ai-worker.js:246` |
| `guestPerDay` | функція | `worker/flow-ai-worker.js:248` |
| `guestOver` | функція | `worker/flow-ai-worker.js:256` |
| `isNewUserMessage` | функція | `worker/flow-ai-worker.js:283` |
| `FAST_MODEL` | значення | `worker/flow-ai-worker.js:340` |
| `AI_USE_TIMEOUT_MS` | значення | `worker/flow-ai-worker.js:341` |
| `MEM_LIMITS` | обʼєкт | `worker/flow-ai-worker.js:342` |
| `MEM_USERS_MAX` | значення | `worker/flow-ai-worker.js:343` |
| `OWED_MS` | значення | `worker/flow-ai-worker.js:344` |
| `LIMITED_RAW_MAX` | значення | `worker/flow-ai-worker.js:345` |
| `LIMITED_TEXT_MAX` | значення | `worker/flow-ai-worker.js:346` |
| `LIMITED_IMAGES_MAX` | значення | `worker/flow-ai-worker.js:347` |
| `LIMITED_AUDIO_MAX` | значення | `worker/flow-ai-worker.js:348` |
| `LIMIT_TEXT` | обʼєкт | `worker/flow-ai-worker.js:349` |
| `ADVICE_NOTE` | значення | `worker/flow-ai-worker.js:354` |
| `memUse` | обʼєкт | `worker/flow-ai-worker.js:357` |
| `owed` | обʼєкт | `worker/flow-ai-worker.js:358` |
| `limitsOn` | функція | `worker/flow-ai-worker.js:360` |
| `isUnlimited` | функція | `worker/flow-ai-worker.js:366` |
| `aiUse` | функція | `worker/flow-ai-worker.js:373` |
| `memCount` | функція | `worker/flow-ai-worker.js:399` |
| `countUse` | функція | `worker/flow-ai-worker.js:418` |
| `limitBody` | функція | `worker/flow-ai-worker.js:424` |
| `oweLater` | функція | `worker/flow-ai-worker.js:428` |
| `imageWeight` | функція | `worker/flow-ai-worker.js:434` |
| `ownTools` | функція | `worker/flow-ai-worker.js:450` |
| `EL11_VOICE_DEFAULT` | значення | `worker/flow-ai-worker.js:462` |
| `TTS_VOICES` | масив | `worker/flow-ai-worker.js:464` |
| `UPSTREAM_TIMEOUT_MS` | значення | `worker/flow-ai-worker.js:468` |
| `base64FromBytes` | функція | `worker/flow-ai-worker.js:983` |
| `xmlEsc` | функція | `worker/flow-ai-worker.js:992` |

### `worker/preview-worker.js` — 24 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `ORIGINS_DEFAULT` | масив | `worker/preview-worker.js:27` |
| `originAllowed` | функція | `worker/preview-worker.js:34` |
| `RATE_WINDOW_MS` | значення | `worker/preview-worker.js:46` |
| `RATE_PER_MIN_DEFAULT` | значення | `worker/preview-worker.js:47` |
| `rateHits` | обʼєкт | `worker/preview-worker.js:48` |
| `rateWait` | функція | `worker/preview-worker.js:49` |
| `AUTH_TTL_MS` | значення | `worker/preview-worker.js:60` |
| `authSeen` | обʼєкт | `worker/preview-worker.js:61` |
| `authProblem` | функція | `worker/preview-worker.js:62` |
| `BAD_SUFFIX` | масив | `worker/preview-worker.js:89` |
| `safeTarget` | функція | `worker/preview-worker.js:90` |
| `TIMEOUT_MS` | значення | `worker/preview-worker.js:105` |
| `HTML_MAX` | значення | `worker/preview-worker.js:106` |
| `IMG_MAX` | значення | `worker/preview-worker.js:107` |
| `IMG_SIDE_MAX` | значення | `worker/preview-worker.js:108` |
| `IMG_TYPES` | значення | `worker/preview-worker.js:109` |
| `UA` | значення | `worker/preview-worker.js:111` |
| `getChecked` | функція | `worker/preview-worker.js:114` |
| `readCapped` | функція | `worker/preview-worker.js:133` |
| `decodeEntities` | функція | `worker/preview-worker.js:150` |
| `metaTags` | функція | `worker/preview-worker.js:158` |
| `clip` | функція | `worker/preview-worker.js:173` |
| `imgDims` | функція | `worker/preview-worker.js:176` |
| `toBase64` | функція | `worker/preview-worker.js:193` |

### `worker/test-mcp-worker.mjs` — 42 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `file` | значення | `worker/test-mcp-worker.mjs:9` |
| `worker` | значення | `worker/test-mcp-worker.mjs:10` |
| `SB` | значення | `worker/test-mcp-worker.mjs:12` |
| `SELF` | значення | `worker/test-mcp-worker.mjs:13` |
| `ENV` | обʼєкт | `worker/test-mcp-worker.mjs:14` |
| `UA` | значення | `worker/test-mcp-worker.mjs:16` |
| `UARR` | значення | `worker/test-mcp-worker.mjs:17` |
| `PNG` | значення | `worker/test-mcp-worker.mjs:18` |
| `BIGIMG` | значення | `worker/test-mcp-worker.mjs:19` |
| `b64u` | функція | `worker/test-mcp-worker.mjs:22` |
| `mkKey` | функція | `worker/test-mcp-worker.mjs:23` |
| `good` | значення | `worker/test-mcp-worker.mjs:28` |
| `evil` | значення | `worker/test-mcp-worker.mjs:29` |
| `now` | функція | `worker/test-mcp-worker.mjs:30` |
| `claims` | значення | `worker/test-mcp-worker.mjs:31` |
| `sign` | функція | `worker/test-mcp-worker.mjs:33` |
| `sent` | масив | `worker/test-mcp-worker.mjs:41` |
| `cloudStatus` | значення | `worker/test-mcp-worker.mjs:42` |
| `jwksHits` | значення | `worker/test-mcp-worker.mjs:43` |
| `jwksStatus` | значення | `worker/test-mcp-worker.mjs:44` |
| `DATA` | обʼєкт | `worker/test-mcp-worker.mjs:45` |
| `privFail` | значення | `worker/test-mcp-worker.mjs:53` |
| `raceOnce` | значення | `worker/test-mcp-worker.mjs:54` |
| `toCloud` | функція | `worker/test-mcp-worker.mjs:100` |
| `rpcId` | значення | `worker/test-mcp-worker.mjs:103` |
| `call` | функція | `worker/test-mcp-worker.mjs:104` |
| `tool` | значення | `worker/test-mcp-worker.mjs:115` |
| `pass` | значення | `worker/test-mcp-worker.mjs:117` |
| `check` | функція | `worker/test-mcp-worker.mjs:118` |
| `T` | значення | `worker/test-mcp-worker.mjs:120` |
| `r` | значення | `worker/test-mcp-worker.mjs:123` |
| `bad` | функція | `worker/test-mcp-worker.mjs:137` |
| `tools` | значення | `worker/test-mcp-worker.mjs:210` |
| `imgOf` | функція | `worker/test-mcp-worker.mjs:267` |
| `inboxOf` | функція | `worker/test-mcp-worker.mjs:303` |
| `n0` | значення | `worker/test-mcp-worker.mjs:314` |
| `big1` | обʼєкт | `worker/test-mcp-worker.mjs:370` |
| `ids3` | функція | `worker/test-mcp-worker.mjs:384` |
| `all` | масив | `worker/test-mcp-worker.mjs:647` |
| `orig` | значення | `worker/test-mcp-worker.mjs:648` |
| `src` | значення | `worker/test-mcp-worker.mjs:657` |
| `writes` | функція | `worker/test-mcp-worker.mjs:658` |

### `worker/test-preview-worker.mjs` — 11 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `file` | значення | `worker/test-preview-worker.mjs:7` |
| `worker` | значення | `worker/test-preview-worker.mjs:8` |
| `PNG` | обʼєкт | `worker/test-preview-worker.mjs:10` |
| `sent` | масив | `worker/test-preview-worker.mjs:11` |
| `GH` | значення | `worker/test-preview-worker.mjs:40` |
| `ENV` | обʼєкт | `worker/test-preview-worker.mjs:41` |
| `ipN` | значення | `worker/test-preview-worker.mjs:42` |
| `call` | функція | `worker/test-preview-worker.mjs:43` |
| `fails` | значення | `worker/test-preview-worker.mjs:54` |
| `check` | функція | `worker/test-preview-worker.mjs:55` |
| `x` | значення | `worker/test-preview-worker.mjs:57` |

### `worker/test-worker.mjs` — 13 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `file` | значення | `worker/test-worker.mjs:8` |
| `worker` | значення | `worker/test-worker.mjs:9` |
| `sent` | масив | `worker/test-worker.mjs:11` |
| `rpc` | значення | `worker/test-worker.mjs:12` |
| `upstream` | значення | `worker/test-worker.mjs:13` |
| `toAnthropic` | функція | `worker/test-worker.mjs:31` |
| `lastPayload` | функція | `worker/test-worker.mjs:32` |
| `GH` | значення | `worker/test-worker.mjs:34` |
| `ipN` | значення | `worker/test-worker.mjs:35` |
| `call` | функція | `worker/test-worker.mjs:36` |
| `msgs` | масив | `worker/test-worker.mjs:44` |
| `fails` | значення | `worker/test-worker.mjs:46` |
| `check` | функція | `worker/test-worker.mjs:47` |
