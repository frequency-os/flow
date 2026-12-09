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
| Файлів JS | 124 |
| Рядків JS | 54344 |
| Файлів CSS | 59 |
| Рядків CSS | 13975 |
| Сутностей верхнього рівня | 4310 |
| Ключів сховища (FLOW_KEYS) | 94 |

## Файли JS

| Файл | Рядків | Сутностей |
|---|---|---|
| `desktop/main.js` | 258 | 14 |
| `desktop/preload.js` | 24 | 0 |
| `src/scripts/01-crash-screen.js` | 111 | 14 |
| `src/scripts/03-quota-banner.js` | 14 | 2 |
| `src/scripts/21-newyear-countdown.js` | 168 | 16 |
| `src/scripts/40-pets-3d.js` | 297 | 0 |
| `src/scripts/41-theme-layer.js` | 153 | 0 |
| `src/scripts/42-voice-island.js` | 855 | 0 |
| `src/scripts/core/01-base.js` | 481 | 39 |
| `src/scripts/core/02-storage.js` | 2771 | 221 |
| `src/scripts/core/03-platform.js` | 75 | 18 |
| `src/scripts/core/04-folders-nav.js` | 454 | 63 |
| `src/scripts/core/05-spaces.js` | 723 | 60 |
| `src/scripts/core/06-wishes.js` | 1747 | 129 |
| `src/scripts/core/07-values.js` | 21 | 4 |
| `src/scripts/core/08-finance.js` | 1057 | 151 |
| `src/scripts/core/09-goals.js` | 808 | 34 |
| `src/scripts/core/10-planner.js` | 316 | 28 |
| `src/scripts/core/11-ai-flow.js` | 869 | 108 |
| `src/scripts/core/12-ai-agent.js` | 2810 | 131 |
| `src/scripts/core/13-pets.js` | 234 | 16 |
| `src/scripts/core/14-react.js` | 343 | 43 |
| `src/scripts/core/15-flow-spot.js` | 2472 | 148 |
| `src/scripts/core/16-dashboard.js` | 1642 | 88 |
| `src/scripts/core/17-folder-render.js` | 16 | 2 |
| `src/scripts/core/18-debts.js` | 271 | 24 |
| `src/scripts/core/19-spending.js` | 136 | 14 |
| `src/scripts/core/20-work.js` | 644 | 63 |
| `src/scripts/core/21-patterns.js` | 34 | 6 |
| `src/scripts/core/22-diary.js` | 1019 | 109 |
| `src/scripts/core/22a-blocks.js` | 188 | 8 |
| `src/scripts/core/23-board.js` | 323 | 30 |
| `src/scripts/core/24-reminders.js` | 195 | 17 |
| `src/scripts/core/25-reader.js` | 566 | 40 |
| `src/scripts/core/26-blocks-render.js` | 1207 | 16 |
| `src/scripts/core/27-canvas.js` | 782 | 42 |
| `src/scripts/core/28-vision.js` | 36 | 3 |
| `src/scripts/core/29-more-screen.js` | 684 | 34 |
| `src/scripts/core/30-dev-gate.js` | 38 | 5 |
| `src/scripts/core/32-global-search.js` | 152 | 13 |
| `src/scripts/core/34-shortcuts.js` | 54 | 5 |
| `src/scripts/core/35-channel.js` | 709 | 65 |
| `src/scripts/core/36-chats.js` | 1649 | 184 |
| `src/scripts/core/37-ai-privacy.js` | 204 | 20 |
| `src/scripts/core/39-spheres.js` | 231 | 20 |
| `src/scripts/core/40-year-letter.js` | 294 | 30 |
| `src/scripts/core/41-journal.js` | 841 | 73 |
| `src/scripts/core/42-day.js` | 363 | 41 |
| `src/scripts/core/43-month.js` | 299 | 42 |
| `src/scripts/core/44-prizes.js` | 172 | 24 |
| `src/scripts/core/45-year.js` | 143 | 21 |
| `src/scripts/core/46-wallet.js` | 1265 | 110 |
| `src/scripts/core/47-rules.js` | 363 | 31 |
| `src/scripts/core/48-hero.js` | 342 | 41 |
| `src/scripts/core/48-widgets.js` | 1031 | 115 |
| `src/scripts/core/49-calendar.js` | 339 | 39 |
| `src/scripts/core/49-finlit.js` | 151 | 18 |
| `src/scripts/core/50-quickadd.js` | 66 | 5 |
| `src/scripts/core/51-money-reset.js` | 149 | 16 |
| `src/scripts/core/52-fresh-start.js` | 235 | 32 |
| `src/scripts/core/53-starter.js` | 178 | 22 |
| `src/scripts/core/54-intro.js` | 131 | 13 |
| `src/scripts/core/54-links.js` | 294 | 31 |
| `src/scripts/core/55-focus.js` | 399 | 43 |
| `src/scripts/core/56-run.js` | 347 | 50 |
| `src/scripts/core/57-core.js` | 179 | 17 |
| `src/scripts/core/57-my-plan.js` | 492 | 50 |
| `src/scripts/core/58-moods.js` | 364 | 41 |
| `src/scripts/core/60-core-actions.js` | 1820 | 69 |
| `src/scripts/core/61-folder-canvas.js` | 153 | 15 |
| `src/scripts/core/62-block-store.js` | 221 | 28 |
| `src/scripts/core/63-widget-sheet.js` | 385 | 22 |
| `src/scripts/core/64-rich-text.js` | 196 | 23 |
| `src/scripts/core/65-plan.js` | 634 | 83 |
| `src/scripts/core/66-year-planner.js` | 1240 | 138 |
| `src/scripts/core/67-work-panel.js` | 89 | 9 |
| `src/scripts/core/68-ready-folders.js` | 46 | 6 |
| `src/scripts/core/69-vis-session.js` | 117 | 6 |
| `src/scripts/core/70-wish-path.js` | 199 | 14 |
| `src/scripts/core/71-lenses.js` | 323 | 32 |
| `src/scripts/core/72-rit-finish.js` | 106 | 9 |
| `src/scripts/core/73-rit-media.js` | 103 | 4 |
| `src/scripts/core/74-wish-map2.js` | 93 | 10 |
| `src/scripts/core/75-rit-history.js` | 115 | 7 |
| `src/scripts/core/76-capsule.js` | 163 | 16 |
| `src/scripts/core/77-mcp-inbox.js` | 343 | 32 |
| `src/scripts/core/78-now.js` | 180 | 17 |
| `src/scripts/core/79-capacity.js` | 132 | 18 |
| `src/scripts/core/80-wallet-insights.js` | 233 | 33 |
| `src/scripts/page-editor/01-palette.js` | 179 | 18 |
| `src/scripts/page-editor/02-block-styles.js` | 992 | 68 |
| `src/scripts/page-editor/03-premium-pack.js` | 1237 | 63 |
| `src/scripts/page-editor/04-table.js` | 224 | 25 |
| `src/scripts/page-editor/05-fold.js` | 66 | 8 |
| `src/scripts/page-editor/08-w-projects-hub.js` | 858 | 48 |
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
| `tools/make-icon.js` | 40 | 5 |
| `tools/mcp-blocks.mjs` | 130 | 16 |
| `tools/scriptcheck.js` | 98 | 12 |
| `tools/smoke.js` | 83 | 5 |
| `tools/sync-fake-cloud.js` | 250 | 24 |
| `tools/test-capacity.mjs` | 62 | 16 |
| `tools/test-migrations.js` | 773 | 58 |
| `tools/test-month.js` | 200 | 7 |
| `tools/test-oauth-lock.mjs` | 345 | 26 |
| `tools/test-rls.mjs` | 150 | 16 |
| `tools/test-sync.js` | 851 | 56 |
| `worker/flow-ai-worker.js` | 746 | 36 |
| `worker/frequency-mcp-worker.js` _(мініфікований вендор)_ | 1012 | — |
| `worker/preview-worker.js` | 269 | 24 |
| `worker/test-mcp-worker.mjs` | 564 | 42 |
| `worker/test-preview-worker.mjs` | 103 | 11 |
| `worker/test-worker.mjs` | 346 | 11 |

## Файли CSS

| Файл | Рядків | Селекторів |
|---|---|---|
| `src/styles/00-fonts.css` | 68 | 0 |
| `src/styles/04-diary.css` | 305 | 0 |
| `src/styles/10-fd26.css` | 29 | 0 |
| `src/styles/12-theme-nightfire.css` | 392 | 2 |
| `src/styles/16-mx.css` | 240 | 2 |
| `src/styles/17-horizon.css` | 244 | 1 |
| `src/styles/18-standalone.css` | 43 | 1 |
| `src/styles/19-themes-flat.css` | 417 | 3 |
| `src/styles/20-depth.css` | 129 | 8 |
| `src/styles/21-hero-week.css` | 133 | 2 |
| `src/styles/22-more-screen.css` | 203 | 0 |
| `src/styles/23-doc-readable.css` | 102 | 4 |
| `src/styles/24-glass.css` | 226 | 3 |
| `src/styles/core/01-tokens-base.css` | 290 | 5 |
| `src/styles/core/02-page-editor.css` | 1474 | 9 |
| `src/styles/core/03-folders-projects.css` | 713 | 0 |
| `src/styles/core/04-menus.css` | 94 | 0 |
| `src/styles/core/05-values-wishes.css` | 204 | 0 |
| `src/styles/core/06-goals.css` | 206 | 0 |
| `src/styles/core/07-finance.css` | 624 | 0 |
| `src/styles/core/08-work.css` | 266 | 0 |
| `src/styles/core/09-board-canvas.css` | 188 | 3 |
| `src/styles/core/10-reader-blocks.css` | 448 | 4 |
| `src/styles/core/11-spaces-desktop.css` | 225 | 0 |
| `src/styles/core/12-pets-more-planner.css` | 1236 | 0 |
| `src/styles/core/13-search-capture.css` | 84 | 0 |
| `src/styles/core/18-channel.css` | 205 | 0 |
| `src/styles/core/19-chats.css` | 411 | 0 |
| `src/styles/core/21-spheres.css` | 81 | 0 |
| `src/styles/core/22-year-letter.css` | 70 | 0 |
| `src/styles/core/23-ritual-steps.css` | 79 | 0 |
| `src/styles/core/24-home-gallery.css` | 419 | 0 |
| `src/styles/core/25-journal.css` | 316 | 0 |
| `src/styles/core/26-day.css` | 175 | 0 |
| `src/styles/core/27-month.css` | 212 | 0 |
| `src/styles/core/28-prizes.css` | 43 | 0 |
| `src/styles/core/29-year.css` | 82 | 0 |
| `src/styles/core/30-wallet.css` | 382 | 0 |
| `src/styles/core/31-rules.css` | 76 | 0 |
| `src/styles/core/32-widgets.css` | 469 | 0 |
| `src/styles/core/33-starter.css` | 63 | 0 |
| `src/styles/core/34-intro.css` | 106 | 0 |
| `src/styles/core/35-focus.css` | 112 | 0 |
| `src/styles/core/36-run.css` | 57 | 0 |
| `src/styles/core/37-moods.css` | 86 | 0 |
| `src/styles/core/37-my-plan.css` | 161 | 0 |
| `src/styles/core/39-folder-canvas.css` | 43 | 0 |
| `src/styles/core/40-block-store.css` | 154 | 0 |
| `src/styles/core/41-widget-sheet.css` | 200 | 0 |
| `src/styles/core/42-plan.css` | 320 | 2 |
| `src/styles/core/43-year-planner.css` | 528 | 0 |
| `src/styles/core/44-vis-session.css` | 48 | 0 |
| `src/styles/core/45-lenses.css` | 279 | 0 |
| `src/styles/core/46-rit-finish.css` | 29 | 0 |
| `src/styles/core/47-rit-media.css` | 40 | 0 |
| `src/styles/core/48-wish-map2.css` | 35 | 0 |
| `src/styles/core/49-rit-history.css` | 44 | 0 |
| `src/styles/core/50-capsule.css` | 30 | 0 |
| `src/styles/core/51-now.css` | 37 | 0 |

## Ключі сховища — FLOW_KEYS (94)

`src/scripts/core/01-base.js`

`0` · `active_space_map_v2` · `ai_chat` · `ai_chats_col` · `ai_endpoint` · `ai_memory`

`ai_mentor_v1` · `ai_pet` · `ai_privacy_v1` · `ai_prompts` · `ai_threads_v1` · `ai_voice`

`ai_win_mode` · `ai_win_w` · `blocks_got` · `blockusage` · `board` · `chats_v1`

`collage_board` · `custom_avatar_v1` · `customboards` · `debts` · `diary_books_v1` · `diary_entries_v1`

`diary_insights_v1` · `envelopes` · `fin_accounts` · `fin_books` · `fin_curs` · `fin_fs`

`fin_ops` · `fin_projects` · `fin_recurring` · `fin_tomb` · `flowPgCovers` · `flowcardskin`

`flowprotheme` · `flowtheme` · `folder_widgets` · `folderopts` · `folders_cfg` · `folders_deleted_v1`

`folders_order` · `folderview` · `forcedesktop` · `forcemobile` · `fx_cfg` · `fx_mode`

`fx_say` · `goals_data` · `hero_look` · `home_glass_on` · `home_tabs_del` · `home_tabs_v1`

`homeov` · `hometab` · `hometab_start` · `homewidgets` · `htab_chats_off` · `htabs_view`

`i18n_content_cache` · `income_cards` · `lang_pref` · `main_cur` · `patterns_chains` · `patterns_score`

`patterns_transform` · `pet_hidden` · `pet_pos` · `pet_sleep` · `readerCfg` · `ritual_board`

`sidebarcol` · `spacecanvas` · `spacecanvaszoom` · `spacefull` · `spaces_map_v2` · `spaceview`

`spacewide` · `spend` · `switcher_style` · `ui_mode` · `upgrade_profile_v1` · `values_state`

`vision_v1` · `wish_active_days_v1` · `wish_price` · `wishes_board` · `wl_prefs` · `work_blocks`

`work_cfg` · `work_extras` · `work_sessions` · `world_game`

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

### `src/scripts/21-newyear-countdown.js` — 16 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `MONTHS` | масив | `src/scripts/21-newyear-countdown.js:3` |
| `midnight` | функція | `src/scripts/21-newyear-countdown.js:4` |
| `targetDate` | функція | `src/scripts/21-newyear-countdown.js:5` |
| `daysInYear` | функція | `src/scripts/21-newyear-countdown.js:6` |
| `pointB` | функція | `src/scripts/21-newyear-countdown.js:10` |
| `runEnd` | функція | `src/scripts/21-newyear-countdown.js:22` |
| `goalEnd` | функція | `src/scripts/21-newyear-countdown.js:26` |
| `enLang` | функція | `src/scripts/21-newyear-countdown.js:31` |
| `tickWidget` | функція | `src/scripts/21-newyear-countdown.js:34` |
| `window.__nycTap` | функція | `src/scripts/21-newyear-countdown.js:57` |
| `curView` | значення | `src/scripts/21-newyear-countdown.js:65` |
| `tickHero` | функція | `src/scripts/21-newyear-countdown.js:66` |
| `renderView` | функція | `src/scripts/21-newyear-countdown.js:86` |
| `refreshScreen` | функція | `src/scripts/21-newyear-countdown.js:141` |
| `window.__nycRefresh` | значення | `src/scripts/21-newyear-countdown.js:142` |
| `window.goNYC` | функція | `src/scripts/21-newyear-countdown.js:163` |

### `src/scripts/40-pets-3d.js` — порожньо на верхньому рівні

### `src/scripts/41-theme-layer.js` — порожньо на верхньому рівні

### `src/scripts/42-voice-island.js` — порожньо на верхньому рівні

### `src/scripts/core/01-base.js` — 39 сутностей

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
| `window.FLOW_KEYS` | масив | `src/scripts/core/01-base.js:120` |
| `window.FLOW_RAW_KEYS` | масив | `src/scripts/core/01-base.js:200` |
| `getLang` | функція | `src/scripts/core/01-base.js:218` |
| `setLang` | функція | `src/scripts/core/01-base.js:219` |
| `window.__flowLang` | значення | `src/scripts/core/01-base.js:220` |
| `window.flowLang` | значення | `src/scripts/core/01-base.js:221` |
| `window.flowSetLang` | значення | `src/scripts/core/01-base.js:222` |
| `I18N_DICT` | обʼєкт | `src/scripts/core/01-base.js:227` |
| `I18N_WORDS` | масив | `src/scripts/core/01-base.js:327` |
| `wordLevelTranslate` | функція | `src/scripts/core/01-base.js:355` |
| `I18N_NO_TOUCH` | обʼєкт | `src/scripts/core/01-base.js:370` |
| `translateNode` | функція | `src/scripts/core/01-base.js:373` |
| `i18nApply` | функція | `src/scripts/core/01-base.js:396` |
| `window.i18nApply` | значення | `src/scripts/core/01-base.js:400` |
| `i18nBlocked` | функція | `src/scripts/core/01-base.js:404` |
| `raf` | значення | `src/scripts/core/01-base.js:414` |
| `flush` | функція | `src/scripts/core/01-base.js:415` |
| `mo` | функція | `src/scripts/core/01-base.js:422` |
| `contentTranslateOn` | функція | `src/scripts/core/01-base.js:443` |
| `window.flowContentTranslateOn` | значення | `src/scripts/core/01-base.js:446` |
| `hash` | функція | `src/scripts/core/01-base.js:447` |
| `cacheGet` | функція | `src/scripts/core/01-base.js:448` |
| `window.flowTranslateContent` | функція | `src/scripts/core/01-base.js:453` |
| `window.__flowErrors` | масив | `src/scripts/core/01-base.js:469` |
| `push` | функція | `src/scripts/core/01-base.js:470` |
| `window.flowErrors` | функція | `src/scripts/core/01-base.js:479` |

### `src/scripts/core/02-storage.js` — 221 сутностей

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
| `sbBatchCache` | значення | `src/scripts/core/02-storage.js:404` |
| `sbBatchTs` | обʼєкт | `src/scripts/core/02-storage.js:405` |
| `sbBatchRaw` | обʼєкт | `src/scripts/core/02-storage.js:406` |
| `sbSeen` | обʼєкт | `src/scripts/core/02-storage.js:407` |
| `window.__sbReady` | значення | `src/scripts/core/02-storage.js:408` |
| `OWNER_KEY` | значення | `src/scripts/core/02-storage.js:427` |
| `sbOwnerRead` | функція | `src/scripts/core/02-storage.js:428` |
| `sbPastUsers` | функція | `src/scripts/core/02-storage.js:433` |
| `sbForeign` | значення | `src/scripts/core/02-storage.js:439` |
| `sbTabOwner` | значення | `src/scripts/core/02-storage.js:440` |
| `sbReloading` | значення | `src/scripts/core/02-storage.js:441` |
| `sbReloadTab` | функція | `src/scripts/core/02-storage.js:442` |
| `sbSetUser` | функція | `src/scripts/core/02-storage.js:447` |
| `sbOutboxMine` | функція | `src/scripts/core/02-storage.js:485` |
| `loadSupabaseLib` | функція | `src/scripts/core/02-storage.js:496` |
| `sbReadyEvt` | функція | `src/scripts/core/02-storage.js:516` |
| `sbInit` | функція | `src/scripts/core/02-storage.js:517` |
| `window.sbUser` | функція | `src/scripts/core/02-storage.js:616` |
| `sbFromCloud` | функція | `src/scripts/core/02-storage.js:626` |
| `sbToCloud` | функція | `src/scripts/core/02-storage.js:627` |
| `SB_MERGE` | обʼєкт | `src/scripts/core/02-storage.js:650` |
| `SB_BASE_P` | значення | `src/scripts/core/02-storage.js:660` |
| `sbStable` | функція | `src/scripts/core/02-storage.js:662` |
| `sbHash` | функція | `src/scripts/core/02-storage.js:669` |
| `sbFolderHash` | функція | `src/scripts/core/02-storage.js:678` |
| `sbChatHash` | функція | `src/scripts/core/02-storage.js:685` |
| `sbPlainHash` | функція | `src/scripts/core/02-storage.js:692` |
| `sbKind` | функція | `src/scripts/core/02-storage.js:697` |
| `sbIsPlain` | функція | `src/scripts/core/02-storage.js:698` |
| `sbItemHash` | функція | `src/scripts/core/02-storage.js:699` |
| `sbIdOf` | функція | `src/scripts/core/02-storage.js:700` |
| `sbListKeys` | функція | `src/scripts/core/02-storage.js:704` |
| `sbKeysFor` | функція | `src/scripts/core/02-storage.js:712` |
| `sbApplyTookList` | функція | `src/scripts/core/02-storage.js:718` |
| `sbDiaFlat` | функція | `src/scripts/core/02-storage.js:739` |
| `sbDiaUnflat` | функція | `src/scripts/core/02-storage.js:760` |
| `sbDiaOrder` | функція | `src/scripts/core/02-storage.js:775` |
| `sbItemHashes` | функція | `src/scripts/core/02-storage.js:783` |
| `sbBaseGet` | функція | `src/scripts/core/02-storage.js:793` |
| `sbBaseSet` | функція | `src/scripts/core/02-storage.js:800` |
| `sbLastMerge` | обʼєкт | `src/scripts/core/02-storage.js:811` |
| `window.sbBaseAdopt` | функція | `src/scripts/core/02-storage.js:812` |
| `sbForgetNext` | обʼєкт | `src/scripts/core/02-storage.js:829` |
| `window.sbBaseForget` | функція | `src/scripts/core/02-storage.js:830` |
| `sbForgetDone` | функція | `src/scripts/core/02-storage.js:836` |
| `sbMergeBoard` | функція | `src/scripts/core/02-storage.js:845` |
| `sbMergeList` | функція | `src/scripts/core/02-storage.js:868` |
| `sbMergeDiary` | функція | `src/scripts/core/02-storage.js:893` |
| `sbMerge` | функція | `src/scripts/core/02-storage.js:917` |
| `window.sbRestInfo` | функція | `src/scripts/core/02-storage.js:929` |
| `window.sbAccessToken` | функція | `src/scripts/core/02-storage.js:930` |
| `sbPrefetchAll` | функція | `src/scripts/core/02-storage.js:939` |
| `sbLocalVersion` | функція | `src/scripts/core/02-storage.js:954` |
| `window.sbPrefetchAll` | значення | `src/scripts/core/02-storage.js:962` |
| `window.sbCloudHas` | функція | `src/scripts/core/02-storage.js:969` |
| `window.sbCloudFresher` | функція | `src/scripts/core/02-storage.js:970` |
| `window.sbCacheLocal` | функція | `src/scripts/core/02-storage.js:984` |
| `sbCacheFresh` | функція | `src/scripts/core/02-storage.js:990` |
| `sbIsEmptyVal` | функція | `src/scripts/core/02-storage.js:1012` |
| `window.sbDataTrusted` | функція | `src/scripts/core/02-storage.js:1027` |
| `keyRead` | обʼєкт | `src/scripts/core/02-storage.js:1043` |
| `keyMark` | обʼєкт | `src/scripts/core/02-storage.js:1044` |
| `keyRecon` | обʼєкт | `src/scripts/core/02-storage.js:1045` |
| `keyPending` | обʼєкт | `src/scripts/core/02-storage.js:1046` |
| `sbLastGot` | обʼєкт | `src/scripts/core/02-storage.js:1047` |
| `autoDepth` | значення | `src/scripts/core/02-storage.js:1048` |
| `sbReconciled` | функція | `src/scripts/core/02-storage.js:1049` |
| `window.storeMarkRead` | функція | `src/scripts/core/02-storage.js:1051` |
| `window.storeKeyReady` | функція | `src/scripts/core/02-storage.js:1071` |
| `window.storeAutoBegin` | функція | `src/scripts/core/02-storage.js:1081` |
| `window.storeAuto` | функція | `src/scripts/core/02-storage.js:1085` |
| `sbWriteMeta` | функція | `src/scripts/core/02-storage.js:1102` |
| `sbMergeHeld` | функція | `src/scripts/core/02-storage.js:1134` |
| `HK_PREFIX` | значення | `src/scripts/core/02-storage.js:1176` |
| `HW_PREFIX` | значення | `src/scripts/core/02-storage.js:1177` |
| `HM_PREFIX` | значення | `src/scripts/core/02-storage.js:1178` |
| `sbKeepHeld` | функція | `src/scripts/core/02-storage.js:1179` |
| `sbKeepMerged` | функція | `src/scripts/core/02-storage.js:1196` |
| `sbReconcile` | функція | `src/scripts/core/02-storage.js:1211` |
| `sbCommitReconciled` | функція | `src/scripts/core/02-storage.js:1232` |
| `sbSigningIn` | значення | `src/scripts/core/02-storage.js:1253` |
| `window.sbSignInGoogle` | функція | `src/scripts/core/02-storage.js:1254` |
| `window.sbSignOut` | функція | `src/scripts/core/02-storage.js:1372` |
| `origGet` | значення | `src/scripts/core/02-storage.js:1410` |
| `origSet` | значення | `src/scripts/core/02-storage.js:1411` |
| `origDelete` | значення | `src/scripts/core/02-storage.js:1412` |
| `origList` | значення | `src/scripts/core/02-storage.js:1413` |
| `sbGet` | функція | `src/scripts/core/02-storage.js:1415` |
| `sbWriteQueue` | обʼєкт | `src/scripts/core/02-storage.js:1487` |
| `sbWriteTimer` | значення | `src/scripts/core/02-storage.js:1488` |
| `sbInFlight` | обʼєкт | `src/scripts/core/02-storage.js:1494` |
| `sbFlushSeq` | значення | `src/scripts/core/02-storage.js:1500` |
| `sbDoneSeq` | обʼєкт | `src/scripts/core/02-storage.js:1501` |
| `sbOutboxSave` | функція | `src/scripts/core/02-storage.js:1504` |
| `sbOutboxTimer` | значення | `src/scripts/core/02-storage.js:1528` |
| `sbOutboxKeys` | обʼєкт | `src/scripts/core/02-storage.js:1529` |
| `sbHiding` | значення | `src/scripts/core/02-storage.js:1530` |
| `sbOutboxSaveSoon` | функція | `src/scripts/core/02-storage.js:1531` |
| `sbOutboxLoad` | функція | `src/scripts/core/02-storage.js:1535` |
| `sbSyncPending` | функція | `src/scripts/core/02-storage.js:1542` |
| `sbScheduleWrite` | функція | `src/scripts/core/02-storage.js:1543` |
| `sbWriteMerged` | функція | `src/scripts/core/02-storage.js:1562` |
| `sbFlushWrites` | функція | `src/scripts/core/02-storage.js:1630` |
| `window.sbFlushWrites` | значення | `src/scripts/core/02-storage.js:1714` |
| `window.sbDropQueue` | функція | `src/scripts/core/02-storage.js:1716` |
| `sbOnHide` | функція | `src/scripts/core/02-storage.js:1723` |
| `sbPullChanged` | функція | `src/scripts/core/02-storage.js:1758` |
| `sbLastPull` | значення | `src/scripts/core/02-storage.js:1780` |
| `sbPullFresh` | функція | `src/scripts/core/02-storage.js:1781` |
| `sbPullAndLoad` | функція | `src/scripts/core/02-storage.js:1799` |
| `window.sbPullFresh` | значення | `src/scripts/core/02-storage.js:1822` |
| `window.sbPullAndLoad` | значення | `src/scripts/core/02-storage.js:1823` |
| `PH_KEY` | значення | `src/scripts/core/02-storage.js:1839` |
| `PH_PENDING` | значення | `src/scripts/core/02-storage.js:1840` |
| `phPendingGet` | функція | `src/scripts/core/02-storage.js:1841` |
| `phPendingSet` | функція | `src/scripts/core/02-storage.js:1842` |
| `phPendingAdd` | функція | `src/scripts/core/02-storage.js:1843` |
| `phPendingDrop` | функція | `src/scripts/core/02-storage.js:1844` |
| `PH_TS` | значення | `src/scripts/core/02-storage.js:1849` |
| `phTsGet` | функція | `src/scripts/core/02-storage.js:1850` |
| `phTsSet` | функція | `src/scripts/core/02-storage.js:1851` |
| `phTsDrop` | функція | `src/scripts/core/02-storage.js:1852` |
| `window.sbPhotoPush` | функція | `src/scripts/core/02-storage.js:1854` |
| `window.sbPhotoFetch` | функція | `src/scripts/core/02-storage.js:1870` |
| `window.sbPhotoList` | функція | `src/scripts/core/02-storage.js:1887` |
| `window.sbPhotoDel` | функція | `src/scripts/core/02-storage.js:1902` |
| `phSyncBusy` | значення | `src/scripts/core/02-storage.js:1912` |
| `sbPhotoSync` | функція | `src/scripts/core/02-storage.js:1913` |
| `window.sbPhotoSync` | значення | `src/scripts/core/02-storage.js:1943` |
| `window.sbWipeAll` | функція | `src/scripts/core/02-storage.js:1948` |
| `prefSet` | функція | `src/scripts/core/02-storage.js:2018` |
| `prefCatchupOne` | функція | `src/scripts/core/02-storage.js:2024` |
| `prefCatchReg` | обʼєкт | `src/scripts/core/02-storage.js:2060` |
| `prefCatchup` | функція | `src/scripts/core/02-storage.js:2061` |
| `window.prefCatchup` | значення | `src/scripts/core/02-storage.js:2065` |
| `window.prefCatchupAll` | функція | `src/scripts/core/02-storage.js:2066` |
| `window.prefsCaught` | функція | `src/scripts/core/02-storage.js:2079` |
| `UIMODE_KEY` | значення | `src/scripts/core/02-storage.js:2086` |
| `window.uiMode` | значення | `src/scripts/core/02-storage.js:2087` |
| `applyUiMode` | функція | `src/scripts/core/02-storage.js:2088` |
| `setUiMode` | функція | `src/scripts/core/02-storage.js:2089` |
| `window.setUiMode` | значення | `src/scripts/core/02-storage.js:2097` |
| `LP` | значення | `src/scripts/core/02-storage.js:2104` |
| `FORMAT` | значення | `src/scripts/core/02-storage.js:2105` |
| `APP` | значення | `src/scripts/core/02-storage.js:2106` |
| `ZIP_JSON` | значення | `src/scripts/core/02-storage.js:2107` |
| `isSvc` | функція | `src/scripts/core/02-storage.js:2115` |
| `RAW_DATA` | масив | `src/scripts/core/02-storage.js:2119` |
| `JSON_KEYS` | масив | `src/scripts/core/02-storage.js:2121` |
| `collect` | функція | `src/scripts/core/02-storage.js:2125` |
| `collectRaw` | функція | `src/scripts/core/02-storage.js:2142` |
| `stats` | функція | `src/scripts/core/02-storage.js:2149` |
| `phBytes` | функція | `src/scripts/core/02-storage.js:2155` |
| `signedIn` | функція | `src/scripts/core/02-storage.js:2156` |
| `photoStats` | функція | `src/scripts/core/02-storage.js:2162` |
| `gatherPhotos` | функція | `src/scripts/core/02-storage.js:2183` |
| `makeEnvelope` | функція | `src/scripts/core/02-storage.js:2210` |
| `loadZip` | функція | `src/scripts/core/02-storage.js:2223` |
| `PH_EXT` | обʼєкт | `src/scripts/core/02-storage.js:2228` |
| `dataUrlParts` | функція | `src/scripts/core/02-storage.js:2229` |
| `makeFile` | функція | `src/scripts/core/02-storage.js:2242` |
| `saveBlob` | функція | `src/scripts/core/02-storage.js:2292` |
| `saveFile` | функція | `src/scripts/core/02-storage.js:2337` |
| `photosGap` | функція | `src/scripts/core/02-storage.js:2344` |
| `tapStillFresh` | функція | `src/scripts/core/02-storage.js:2355` |
| `exportToFile` | функція | `src/scripts/core/02-storage.js:2364` |
| `snapshot` | функція | `src/scripts/core/02-storage.js:2379` |
| `restoreSnapshot` | функція | `src/scripts/core/02-storage.js:2382` |
| `unwrapVal` | функція | `src/scripts/core/02-storage.js:2390` |
| `valOf` | функція | `src/scripts/core/02-storage.js:2395` |
| `checkEnvelope` | функція | `src/scripts/core/02-storage.js:2404` |
| `plural` | функція | `src/scripts/core/02-storage.js:2422` |
| `summarize` | функція | `src/scripts/core/02-storage.js:2427` |
| `readFile` | функція | `src/scripts/core/02-storage.js:2450` |
| `inspectFile` | функція | `src/scripts/core/02-storage.js:2460` |
| `applyEnvelope` | функція | `src/scripts/core/02-storage.js:2489` |
| `pushRestored` | функція | `src/scripts/core/02-storage.js:2515` |
| `applyInspected` | функція | `src/scripts/core/02-storage.js:2544` |
| `importFromFile` | функція | `src/scripts/core/02-storage.js:2562` |
| `window.flowBackup` | обʼєкт | `src/scripts/core/02-storage.js:2568` |
| `window.flowFactoryReset` | функція | `src/scripts/core/02-storage.js:2585` |
| `window.PhotoDB` | значення | `src/scripts/core/02-storage.js:2667` |
| `window.__photoCache` | значення | `src/scripts/core/02-storage.js:2705` |
| `__phPending` | обʼєкт | `src/scripts/core/02-storage.js:2711` |
| `__photoPoke` | функція | `src/scripts/core/02-storage.js:2712` |
| `window.photoSrc` | функція | `src/scripts/core/02-storage.js:2721` |
| `window.photoIsRef` | функція | `src/scripts/core/02-storage.js:2745` |
| `window.photoWarm` | функція | `src/scripts/core/02-storage.js:2746` |
| `window.photoPut` | функція | `src/scripts/core/02-storage.js:2752` |
| `window.photoDel` | функція | `src/scripts/core/02-storage.js:2761` |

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
| `window.KB_ACC_PX` | значення | `src/scripts/core/03-platform.js:61` |
| `window.kbAcc` | функція | `src/scripts/core/03-platform.js:62` |
| `window.micDenyMsg` | функція | `src/scripts/core/03-platform.js:68` |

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
| `FDELKEY` | значення | `src/scripts/core/04-folders-nav.js:191` |
| `FDEL_MAX` | значення | `src/scripts/core/04-folders-nav.js:192` |
| `tombsNorm` | функція | `src/scripts/core/04-folders-nav.js:193` |
| `tombsMerge` | функція | `src/scripts/core/04-folders-nav.js:202` |
| `tombsSame` | функція | `src/scripts/core/04-folders-nav.js:207` |
| `folderTombs` | обʼєкт | `src/scripts/core/04-folders-nav.js:211` |
| `folderTombed` | функція | `src/scripts/core/04-folders-nav.js:214` |
| `saveFolderTombs` | функція | `src/scripts/core/04-folders-nav.js:215` |
| `window.folderTombsReset` | функція | `src/scripts/core/04-folders-nav.js:217` |
| `folderPurge` | функція | `src/scripts/core/04-folders-nav.js:228` |
| `folderDelete` | функція | `src/scripts/core/04-folders-nav.js:275` |
| `mergeFolderTombsRaw` | функція | `src/scripts/core/04-folders-nav.js:293` |
| `applyFolderTombsRaw` | функція | `src/scripts/core/04-folders-nav.js:302` |
| `leaveTombedFolder` | функція | `src/scripts/core/04-folders-nav.js:330` |
| `folderWidgets` | обʼєкт | `src/scripts/core/04-folders-nav.js:349` |
| `FWKEY` | значення | `src/scripts/core/04-folders-nav.js:350` |
| `saveFolderWidgets` | функція | `src/scripts/core/04-folders-nav.js:351` |
| `orderedFolderKeys` | функція | `src/scripts/core/04-folders-nav.js:353` |
| `PROJECT_STATUSES` | масив | `src/scripts/core/04-folders-nav.js:359` |
| `projStatusMeta` | функція | `src/scripts/core/04-folders-nav.js:363` |
| `folderProgress` | функція | `src/scripts/core/04-folders-nav.js:365` |
| `dueLabel` | функція | `src/scripts/core/04-folders-nav.js:377` |
| `projFolderKeys` | функція | `src/scripts/core/04-folders-nav.js:386` |
| `childFolderKeys` | функція | `src/scripts/core/04-folders-nav.js:389` |
| `topFolderKeys` | функція | `src/scripts/core/04-folders-nav.js:392` |
| `isDescendantFolder` | функція | `src/scripts/core/04-folders-nav.js:396` |
| `moveFolderTo` | функція | `src/scripts/core/04-folders-nav.js:404` |
| `goHome` | функція | `src/scripts/core/04-folders-nav.js:418` |
| `goFolder` | функція | `src/scripts/core/04-folders-nav.js:419` |
| `goDebts` | функція | `src/scripts/core/04-folders-nav.js:431` |
| `goFinance` | функція | `src/scripts/core/04-folders-nav.js:432` |
| `goEnvelopes` | функція | `src/scripts/core/04-folders-nav.js:433` |
| `goSpend` | функція | `src/scripts/core/04-folders-nav.js:434` |
| `workOrigin` | значення | `src/scripts/core/04-folders-nav.js:435` |
| `goWork` | функція | `src/scripts/core/04-folders-nav.js:438` |
| `workBack` | функція | `src/scripts/core/04-folders-nav.js:445` |

### `src/scripts/core/05-spaces.js` — 60 сутностей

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
| `dsbFillUser` | функція | `src/scripts/core/05-spaces.js:140` |
| `window.dsbFillUser` | значення | `src/scripts/core/05-spaces.js:163` |
| `dsbProfileSheet` | функція | `src/scripts/core/05-spaces.js:164` |
| `STG_COL` | обʼєкт | `src/scripts/core/05-spaces.js:212` |
| `STG_IC` | обʼєкт | `src/scripts/core/05-spaces.js:214` |
| `stgSvg` | функція | `src/scripts/core/05-spaces.js:242` |
| `stgIco` | функція | `src/scripts/core/05-spaces.js:246` |
| `renderSettingsCard` | функція | `src/scripts/core/05-spaces.js:261` |
| `window.renderSettingsCard` | значення | `src/scripts/core/05-spaces.js:365` |
| `openSettings` | функція | `src/scripts/core/05-spaces.js:370` |
| `window.openSettingsSheet` | значення | `src/scripts/core/05-spaces.js:377` |
| `sidebarCollapsed` | значення | `src/scripts/core/05-spaces.js:419` |
| `applyChrome` | функція | `src/scripts/core/05-spaces.js:425` |
| `homeWidgets` | значення | `src/scripts/core/05-spaces.js:441` |
| `applyHomeWidgets` | функція | `src/scripts/core/05-spaces.js:444` |
| `THEME_SETS` | обʼєкт | `src/scripts/core/05-spaces.js:469` |
| `THEME_LEGACY` | обʼєкт | `src/scripts/core/05-spaces.js:472` |
| `themeResolve` | функція | `src/scripts/core/05-spaces.js:474` |
| `THEME_META` | обʼєкт | `src/scripts/core/05-spaces.js:476` |
| `THEME_KEYS` | значення | `src/scripts/core/05-spaces.js:480` |
| `isTheme` | функція | `src/scripts/core/05-spaces.js:481` |
| `themeSetOf` | функція | `src/scripts/core/05-spaces.js:483` |
| `themeIsDark` | функція | `src/scripts/core/05-spaces.js:487` |
| `theme` | значення | `src/scripts/core/05-spaces.js:488` |
| `applyTheme` | функція | `src/scripts/core/05-spaces.js:493` |
| `setTheme` | функція | `src/scripts/core/05-spaces.js:518` |
| `setThemeSet` | функція | `src/scripts/core/05-spaces.js:528` |
| `toggleTheme` | функція | `src/scripts/core/05-spaces.js:532` |
| `proTheme` | значення | `src/scripts/core/05-spaces.js:549` |
| `applyProTheme` | функція | `src/scripts/core/05-spaces.js:551` |
| `toggleProTheme` | функція | `src/scripts/core/05-spaces.js:557` |
| `cardSkin` | значення | `src/scripts/core/05-spaces.js:567` |
| `applyCardSkin` | функція | `src/scripts/core/05-spaces.js:569` |
| `RR_DEFS` | обʼєкт | `src/scripts/core/05-spaces.js:590` |
| `rrCfg` | функція | `src/scripts/core/05-spaces.js:591` |
| `rrSave` | функція | `src/scripts/core/05-spaces.js:596` |
| `rrCfgSheet` | функція | `src/scripts/core/05-spaces.js:597` |
| `renderRightRail` | функція | `src/scripts/core/05-spaces.js:616` |
| `goGoals` | функція | `src/scripts/core/05-spaces.js:644` |
| `prjHexToRgb` | функція | `src/scripts/core/05-spaces.js:647` |
| `prjTileHTML` | функція | `src/scripts/core/05-spaces.js:655` |
| `renderProjects` | функція | `src/scripts/core/05-spaces.js:663` |
| `goProjects` | функція | `src/scripts/core/05-spaces.js:697` |
| `goPlanner` | функція | `src/scripts/core/05-spaces.js:702` |
| `wishBackFn` | значення | `src/scripts/core/05-spaces.js:709` |
| `goWishes` | функція | `src/scripts/core/05-spaces.js:710` |
| `window.goWishes` | значення | `src/scripts/core/05-spaces.js:714` |

### `src/scripts/core/06-wishes.js` — 129 сутностей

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
| `ritForWorld` | функція | `src/scripts/core/06-wishes.js:755` |
| `ritForWorldM` | функція | `src/scripts/core/06-wishes.js:756` |
| `ritDayForWorld` | функція | `src/scripts/core/06-wishes.js:765` |
| `ritDayForWorldM` | функція | `src/scripts/core/06-wishes.js:766` |
| `goRitual` | функція | `src/scripts/core/06-wishes.js:783` |
| `ritCtx` | значення | `src/scripts/core/06-wishes.js:808` |
| `ritWithCtx` | функція | `src/scripts/core/06-wishes.js:809` |
| `ritDaysObj` | функція | `src/scripts/core/06-wishes.js:812` |
| `ritDay` | функція | `src/scripts/core/06-wishes.js:817` |
| `ritDs` | функція | `src/scripts/core/06-wishes.js:818` |
| `ritStreak` | функція | `src/scripts/core/06-wishes.js:819` |
| `ytId` | функція | `src/scripts/core/06-wishes.js:834` |
| `fmtDur` | функція | `src/scripts/core/06-wishes.js:835` |
| `ritRec` | значення | `src/scripts/core/06-wishes.js:838` |
| `ritStopAll` | функція | `src/scripts/core/06-wishes.js:839` |
| `ritRecord` | функція | `src/scripts/core/06-wishes.js:841` |
| `ritPlay` | функція | `src/scripts/core/06-wishes.js:880` |
| `ritMixPlay` | функція | `src/scripts/core/06-wishes.js:881` |
| `ritFieldMic` | функція | `src/scripts/core/06-wishes.js:890` |
| `ritMixMenu` | функція | `src/scripts/core/06-wishes.js:900` |
| `ritAddLink` | функція | `src/scripts/core/06-wishes.js:909` |
| `ritLinkMenu` | функція | `src/scripts/core/06-wishes.js:919` |
| `RIT_CAT` | обʼєкт | `src/scripts/core/06-wishes.js:932` |
| `RIT_TPL` | масив | `src/scripts/core/06-wishes.js:960` |
| `ritEn` | функція | `src/scripts/core/06-wishes.js:975` |
| `ritLoc` | функція | `src/scripts/core/06-wishes.js:976` |
| `RIT_TY` | обʼєкт | `src/scripts/core/06-wishes.js:978` |
| `ritCleanStep` | функція | `src/scripts/core/06-wishes.js:980` |
| `RIT_MORNING_ONLY` | масив | `src/scripts/core/06-wishes.js:991` |
| `ritSteps` | функція | `src/scripts/core/06-wishes.js:992` |
| `RIT_OWN_IC` | обʼєкт | `src/scripts/core/06-wishes.js:998` |
| `ritCat` | функція | `src/scripts/core/06-wishes.js:999` |
| `ritMeta` | функція | `src/scripts/core/06-wishes.js:1000` |
| `ritAudioKey` | функція | `src/scripts/core/06-wishes.js:1003` |
| `ritStepDone` | функція | `src/scripts/core/06-wishes.js:1004` |
| `ritTouch` | функція | `src/scripts/core/06-wishes.js:1011` |
| `ritSaveToday` | функція | `src/scripts/core/06-wishes.js:1012` |
| `ritTplName` | функція | `src/scripts/core/06-wishes.js:1017` |
| `ritStepHTML` | функція | `src/scripts/core/06-wishes.js:1024` |
| `ritMixHTML` | функція | `src/scripts/core/06-wishes.js:1049` |
| `ritLinksHTML` | функція | `src/scripts/core/06-wishes.js:1060` |
| `ritualInnerHTML` | функція | `src/scripts/core/06-wishes.js:1073` |
| `ritualBind` | функція | `src/scripts/core/06-wishes.js:1099` |
| `ritEditor` | функція | `src/scripts/core/06-wishes.js:1166` |
| `RPH_ICON` | значення | `src/scripts/core/06-wishes.js:1249` |
| `ritPhotoCardHTML` | функція | `src/scripts/core/06-wishes.js:1250` |
| `ritPhotoTap` | функція | `src/scripts/core/06-wishes.js:1264` |
| `ritSavePhoto` | функція | `src/scripts/core/06-wishes.js:1280` |
| `ritPhotoMenu` | функція | `src/scripts/core/06-wishes.js:1293` |
| `rmomTimer` | значення | `src/scripts/core/06-wishes.js:1302` |
| `ritEnterMoment` | функція | `src/scripts/core/06-wishes.js:1307` |
| `ritMixRecTap` | функція | `src/scripts/core/06-wishes.js:1371` |
| `ritMixLongOrRec` | функція | `src/scripts/core/06-wishes.js:1372` |
| `CLG_KEY` | значення | `src/scripts/core/06-wishes.js:1380` |
| `collage` | масив | `src/scripts/core/06-wishes.js:1381` |
| `loadCollage` | функція | `src/scripts/core/06-wishes.js:1383` |
| `saveCollage` | функція | `src/scripts/core/06-wishes.js:1385` |
| `goCollage` | функція | `src/scripts/core/06-wishes.js:1388` |
| `clgPickPhotos` | функція | `src/scripts/core/06-wishes.js:1391` |
| `clgImportWishes` | функція | `src/scripts/core/06-wishes.js:1406` |
| `clgMenu` | функція | `src/scripts/core/06-wishes.js:1417` |
| `renderCollage` | функція | `src/scripts/core/06-wishes.js:1430` |
| `clgWrap` | функція | `src/scripts/core/06-wishes.js:1487` |
| `clgWallpaper` | функція | `src/scripts/core/06-wishes.js:1493` |
| `wishDateInfo` | функція | `src/scripts/core/06-wishes.js:1567` |
| `renderWishDeck` | функція | `src/scripts/core/06-wishes.js:1586` |
| `renderWishes` | функція | `src/scripts/core/06-wishes.js:1677` |

### `src/scripts/core/07-values.js` — 4 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `VAL_KEY` | значення | `src/scripts/core/07-values.js:5` |
| `valState` | обʼєкт | `src/scripts/core/07-values.js:6` |
| `loadValues` | функція | `src/scripts/core/07-values.js:18` |
| `todayStr` | функція | `src/scripts/core/07-values.js:21` |

### `src/scripts/core/08-finance.js` — 151 сутностей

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
| `bookAccIds` | функція | `src/scripts/core/08-finance.js:288` |
| `opInBook` | функція | `src/scripts/core/08-finance.js:290` |
| `bookBalance` | функція | `src/scripts/core/08-finance.js:293` |
| `bookSpendable` | функція | `src/scripts/core/08-finance.js:294` |
| `bookFirstAcc` | функція | `src/scripts/core/08-finance.js:295` |
| `accBalance` | функція | `src/scripts/core/08-finance.js:296` |
| `walletSpendable` | функція | `src/scripts/core/08-finance.js:298` |
| `accTrusted` | функція | `src/scripts/core/08-finance.js:299` |
| `accTransfer` | функція | `src/scripts/core/08-finance.js:301` |
| `walletBalance` | функція | `src/scripts/core/08-finance.js:313` |
| `mainCard` | функція | `src/scripts/core/08-finance.js:315` |
| `cardById` | функція | `src/scripts/core/08-finance.js:316` |
| `cardSym` | функція | `src/scripts/core/08-finance.js:317` |
| `cardBalance` | функція | `src/scripts/core/08-finance.js:318` |
| `incomeSummary` | функція | `src/scripts/core/08-finance.js:319` |
| `CUR_LIST` | обʼєкт | `src/scripts/core/08-finance.js:326` |
| `curLocale` | функція | `src/scripts/core/08-finance.js:327` |
| `mainCur` | функція | `src/scripts/core/08-finance.js:329` |
| `curOk` | функція | `src/scripts/core/08-finance.js:336` |
| `curKey` | функція | `src/scripts/core/08-finance.js:338` |
| `curSym` | функція | `src/scripts/core/08-finance.js:339` |
| `money` | функція | `src/scripts/core/08-finance.js:341` |
| `moneyK` | функція | `src/scripts/core/08-finance.js:343` |
| `curLocked` | функція | `src/scripts/core/08-finance.js:350` |
| `setMainCur` | функція | `src/scripts/core/08-finance.js:356` |
| `CUR_MV_KEYS` | масив | `src/scripts/core/08-finance.js:368` |
| `curMvTrusted` | функція | `src/scripts/core/08-finance.js:369` |
| `curMvGuest` | функція | `src/scripts/core/08-finance.js:374` |
| `curMvTargets` | функція | `src/scripts/core/08-finance.js:376` |
| `curMvCounts` | функція | `src/scripts/core/08-finance.js:386` |
| `curSetMainRaw` | функція | `src/scripts/core/08-finance.js:387` |
| `curMvSaveAll` | функція | `src/scripts/core/08-finance.js:391` |
| `curMvRerender` | функція | `src/scripts/core/08-finance.js:392` |
| `curChangeMove` | функція | `src/scripts/core/08-finance.js:394` |
| `curRelabel` | функція | `src/scripts/core/08-finance.js:409` |
| `curMvAll` | функція | `src/scripts/core/08-finance.js:431` |
| `curMvLast` | функція | `src/scripts/core/08-finance.js:439` |
| `curMvUndo` | функція | `src/scripts/core/08-finance.js:444` |
| `curName` | функція | `src/scripts/core/08-finance.js:460` |
| `curListSheet` | функція | `src/scripts/core/08-finance.js:461` |
| `curChangeFlow` | функція | `src/scripts/core/08-finance.js:465` |
| `curRelabelFlow` | функція | `src/scripts/core/08-finance.js:481` |
| `curUndoFlow` | функція | `src/scripts/core/08-finance.js:486` |
| `curPickSheet` | функція | `src/scripts/core/08-finance.js:491` |
| `FX_SYM2CODE` | обʼєкт | `src/scripts/core/08-finance.js:517` |
| `FX_DEF` | обʼєкт | `src/scripts/core/08-finance.js:518` |
| `FX_LAST_KEY` | значення | `src/scripts/core/08-finance.js:519` |
| `finCurCode` | функція | `src/scripts/core/08-finance.js:520` |
| `finUahRate` | функція | `src/scripts/core/08-finance.js:522` |
| `finLastRate` | функція | `src/scripts/core/08-finance.js:530` |
| `finRememberRate` | функція | `src/scripts/core/08-finance.js:536` |
| `finAskRate` | функція | `src/scripts/core/08-finance.js:542` |
| `finFx` | функція | `src/scripts/core/08-finance.js:553` |
| `finOpFx` | функція | `src/scripts/core/08-finance.js:560` |
| `ensureCards` | функція | `src/scripts/core/08-finance.js:568` |
| `migRaw` | функція | `src/scripts/core/08-finance.js:600` |
| `migRates` | функція | `src/scripts/core/08-finance.js:609` |
| `migCurByCard` | функція | `src/scripts/core/08-finance.js:614` |
| `walletSumUAH` | функція | `src/scripts/core/08-finance.js:621` |
| `WALLET_MIG_FLAG` | значення | `src/scripts/core/08-finance.js:641` |
| `migrateToWallet` | функція | `src/scripts/core/08-finance.js:646` |
| `recDayOf` | функція | `src/scripts/core/08-finance.js:684` |
| `recCur` | функція | `src/scripts/core/08-finance.js:686` |
| `recAutoPost` | функція | `src/scripts/core/08-finance.js:687` |
| `workCardId` | значення | `src/scripts/core/08-finance.js:712` |
| `workCard` | функція | `src/scripts/core/08-finance.js:713` |
| `_isExpAny` | функція | `src/scripts/core/08-finance.js:717` |
| `_isIncAny` | функція | `src/scripts/core/08-finance.js:719` |
| `_isRealExpense` | функція | `src/scripts/core/08-finance.js:720` |
| `_isRealIncome` | функція | `src/scripts/core/08-finance.js:721` |
| `monthAgg` | функція | `src/scripts/core/08-finance.js:723` |
| `finView` | значення | `src/scripts/core/08-finance.js:728` |
| `finBalance` | функція | `src/scripts/core/08-finance.js:729` |
| `renderFinance` | функція | `src/scripts/core/08-finance.js:731` |
| `MON_UA` | масив | `src/scripts/core/08-finance.js:741` |
| `renderFinDash` | функція | `src/scripts/core/08-finance.js:747` |
| `bindFinDash` | функція | `src/scripts/core/08-finance.js:798` |
| `renderEnvScreen` | функція | `src/scripts/core/08-finance.js:828` |
| `addFinOp` | функція | `src/scripts/core/08-finance.js:874` |
| `addFinOpCard` | функція | `src/scripts/core/08-finance.js:880` |
| `newRecurring` | функція | `src/scripts/core/08-finance.js:891` |
| `newEnvelope` | функція | `src/scripts/core/08-finance.js:912` |
| `envOpenId` | значення | `src/scripts/core/08-finance.js:930` |
| `openEnvSheet` | функція | `src/scripts/core/08-finance.js:931` |
| `closeEnvSheet` | функція | `src/scripts/core/08-finance.js:936` |
| `finProjects` | масив | `src/scripts/core/08-finance.js:944` |
| `FINPROJKEY` | значення | `src/scripts/core/08-finance.js:945` |
| `saveFinProjects` | функція | `src/scripts/core/08-finance.js:946` |
| `renderEnvSheet` | функція | `src/scripts/core/08-finance.js:950` |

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
| `DOW_SHORT` | масив | `src/scripts/core/09-goals.js:241` |
| `aiPreview` | функція | `src/scripts/core/09-goals.js:242` |
| `aiDraftSentence` | функція | `src/scripts/core/09-goals.js:282` |
| `aiDraftMonths` | функція | `src/scripts/core/09-goals.js:286` |
| `aiDraftFolder` | функція | `src/scripts/core/09-goals.js:293` |
| `aiApplyDraft` | функція | `src/scripts/core/09-goals.js:294` |
| `renderGoals` | функція | `src/scripts/core/09-goals.js:341` |
| `dgDateStr` | функція | `src/scripts/core/09-goals.js:373` |
| `dgWeekDates` | функція | `src/scripts/core/09-goals.js:374` |
| `hmYm` | значення | `src/scripts/core/09-goals.js:380` |
| `hmStreak` | функція | `src/scripts/core/09-goals.js:381` |
| `hmHTML` | функція | `src/scripts/core/09-goals.js:388` |
| `dgListFor` | функція | `src/scripts/core/09-goals.js:412` |
| `dgSync` | функція | `src/scripts/core/09-goals.js:414` |
| `dayGoalsBlock` | функція | `src/scripts/core/09-goals.js:434` |
| `pickFolderForGoal` | функція | `src/scripts/core/09-goals.js:486` |
| `renderGoalsTab` | функція | `src/scripts/core/09-goals.js:530` |

### `src/scripts/core/10-planner.js` — 28 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `PL_COL` | обʼєкт | `src/scripts/core/10-planner.js:2` |
| `PL_RGB` | обʼєкт | `src/scripts/core/10-planner.js:3` |
| `PL_PRIO` | обʼєкт | `src/scripts/core/10-planner.js:4` |
| `plFocusState` | значення | `src/scripts/core/10-planner.js:6` |
| `plFocusToday` | функція | `src/scripts/core/10-planner.js:7` |
| `plData` | функція | `src/scripts/core/10-planner.js:9` |
| `plTodayStr` | функція | `src/scripts/core/10-planner.js:32` |
| `PL_REPEAT_LABEL` | обʼєкт | `src/scripts/core/10-planner.js:34` |
| `plRecurMatchesDay` | функція | `src/scripts/core/10-planner.js:35` |
| `plMaterializeRecurring` | функція | `src/scripts/core/10-planner.js:49` |
| `plBlocksFor` | функція | `src/scripts/core/10-planner.js:63` |
| `PL_MONTH_NAMES` | масив | `src/scripts/core/10-planner.js:67` |
| `plMonthWeeks` | функція | `src/scripts/core/10-planner.js:69` |
| `plHM` | функція | `src/scripts/core/10-planner.js:81` |
| `plHMtoDec` | функція | `src/scripts/core/10-planner.js:82` |
| `plDurLabel` | функція | `src/scripts/core/10-planner.js:83` |
| `PL_ICON_CORE` | обʼєкт | `src/scripts/core/10-planner.js:85` |
| `PL_ICONS` | обʼєкт | `src/scripts/core/10-planner.js:118` |
| `plIconStyle` | функція | `src/scripts/core/10-planner.js:126` |
| `plIco` | функція | `src/scripts/core/10-planner.js:128` |
| `goalPctP` | функція | `src/scripts/core/10-planner.js:137` |
| `renderPath` | функція | `src/scripts/core/10-planner.js:138` |
| `pathFlowHtml` | функція | `src/scripts/core/10-planner.js:163` |
| `brdRing` | функція | `src/scripts/core/10-planner.js:214` |
| `pathBridgeHtml` | функція | `src/scripts/core/10-planner.js:221` |
| `plRerender` | функція | `src/scripts/core/10-planner.js:249` |
| `plFmtMMSS` | функція | `src/scripts/core/10-planner.js:258` |
| `plStartFocus` | функція | `src/scripts/core/10-planner.js:259` |

### `src/scripts/core/11-ai-flow.js` — 108 сутностей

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
| `aiChatLastStr` | значення | `src/scripts/core/11-ai-flow.js:84` |
| `aiSharedSig` | функція | `src/scripts/core/11-ai-flow.js:86` |
| `aiChatWriteGeneral` | функція | `src/scripts/core/11-ai-flow.js:88` |
| `aiChatSave` | функція | `src/scripts/core/11-ai-flow.js:96` |
| `AI_MENTOR_KEY` | значення | `src/scripts/core/11-ai-flow.js:140` |
| `AI_WALLET_FK` | значення | `src/scripts/core/11-ai-flow.js:141` |
| `aiMentors` | обʼєкт | `src/scripts/core/11-ai-flow.js:142` |
| `aiMentorFk` | значення | `src/scripts/core/11-ai-flow.js:143` |
| `aiMentorHold` | значення | `src/scripts/core/11-ai-flow.js:144` |
| `aiMentorDirty` | значення | `src/scripts/core/11-ai-flow.js:145` |
| `aiMentorSharedSig` | значення | `src/scripts/core/11-ai-flow.js:146` |
| `aiMentorForget` | обʼєкт | `src/scripts/core/11-ai-flow.js:147` |
| `aiMentorStr` | функція | `src/scripts/core/11-ai-flow.js:148` |
| `aiMentorClean` | функція | `src/scripts/core/11-ai-flow.js:150` |
| `aiMentorSer` | функція | `src/scripts/core/11-ai-flow.js:161` |
| `aiMentorLoad` | функція | `src/scripts/core/11-ai-flow.js:168` |
| `aiMentorLoadOnce` | функція | `src/scripts/core/11-ai-flow.js:173` |
| `aiMentorSave` | функція | `src/scripts/core/11-ai-flow.js:188` |
| `aiMentorEnter` | функція | `src/scripts/core/11-ai-flow.js:203` |
| `aiMentorExit` | функція | `src/scripts/core/11-ai-flow.js:222` |
| `aiMentorSetRole` | функція | `src/scripts/core/11-ai-flow.js:231` |
| `window.__mentorApplyRemote` | функція | `src/scripts/core/11-ai-flow.js:240` |
| `window.aiMentorEnter` | значення | `src/scripts/core/11-ai-flow.js:253` |
| `window.aiMentorSetRole` | значення | `src/scripts/core/11-ai-flow.js:254` |
| `AI_THREADS_KEY` | значення | `src/scripts/core/11-ai-flow.js:264` |
| `aiThreads` | обʼєкт | `src/scripts/core/11-ai-flow.js:265` |
| `aiThreadId` | значення | `src/scripts/core/11-ai-flow.js:266` |
| `aiThreadHold` | значення | `src/scripts/core/11-ai-flow.js:267` |
| `aiThreadDirty` | значення | `src/scripts/core/11-ai-flow.js:268` |
| `aiThreadDirtyId` | значення | `src/scripts/core/11-ai-flow.js:269` |
| `aiThreadUnread` | обʼєкт | `src/scripts/core/11-ai-flow.js:272` |
| `aiThreadSharedSig` | значення | `src/scripts/core/11-ai-flow.js:273` |
| `aiThreadForget` | обʼєкт | `src/scripts/core/11-ai-flow.js:274` |
| `aiThreadIdOk` | функція | `src/scripts/core/11-ai-flow.js:276` |
| `aiThreadClean` | функція | `src/scripts/core/11-ai-flow.js:277` |
| `aiThreadGrpClean` | функція | `src/scripts/core/11-ai-flow.js:291` |
| `aiOrdNorm` | функція | `src/scripts/core/11-ai-flow.js:293` |
| `aiThreadLinkClean` | функція | `src/scripts/core/11-ai-flow.js:295` |
| `aiThreadSer` | функція | `src/scripts/core/11-ai-flow.js:300` |
| `aiThreadsLoad` | функція | `src/scripts/core/11-ai-flow.js:315` |
| `aiThreadsLoadOnce` | функція | `src/scripts/core/11-ai-flow.js:320` |
| `aiThreadSave` | функція | `src/scripts/core/11-ai-flow.js:339` |
| `aiThreadAutoName` | функція | `src/scripts/core/11-ai-flow.js:359` |
| `aiThreadSig` | функція | `src/scripts/core/11-ai-flow.js:365` |
| `aiThreadEnter` | функція | `src/scripts/core/11-ai-flow.js:366` |
| `aiThreadExit` | функція | `src/scripts/core/11-ai-flow.js:381` |
| `aiThreadNew` | функція | `src/scripts/core/11-ai-flow.js:390` |
| `aiThreadContinue` | функція | `src/scripts/core/11-ai-flow.js:405` |
| `aiThreadLink` | функція | `src/scripts/core/11-ai-flow.js:413` |
| `aiThreadLinkInfo` | функція | `src/scripts/core/11-ai-flow.js:421` |
| `aiThreadLinkCtx` | функція | `src/scripts/core/11-ai-flow.js:434` |
| `aiThreadRename` | функція | `src/scripts/core/11-ai-flow.js:459` |
| `aiThreadLook` | функція | `src/scripts/core/11-ai-flow.js:465` |
| `aiThreadGroup` | функція | `src/scripts/core/11-ai-flow.js:475` |
| `aiThreadGroups` | функція | `src/scripts/core/11-ai-flow.js:481` |
| `aiThreadPinOrder` | функція | `src/scripts/core/11-ai-flow.js:486` |
| `aiThreadArchive` | функція | `src/scripts/core/11-ai-flow.js:502` |
| `aiThreadPin` | функція | `src/scripts/core/11-ai-flow.js:508` |
| `aiThreadDelete` | функція | `src/scripts/core/11-ai-flow.js:513` |
| `aiThreadList` | функція | `src/scripts/core/11-ai-flow.js:519` |
| `window.__threadsApplyRemote` | функція | `src/scripts/core/11-ai-flow.js:526` |
| `aiConvKey` | функція | `src/scripts/core/11-ai-flow.js:546` |
| `window.aiMentorOf` | функція | `src/scripts/core/11-ai-flow.js:547` |
| `window.aiMentorFolder` | функція | `src/scripts/core/11-ai-flow.js:548` |
| `window.aiMentorPeek` | функція | `src/scripts/core/11-ai-flow.js:550` |
| `aiMentorCtx` | функція | `src/scripts/core/11-ai-flow.js:553` |
| `aiWalletMentorCtx` | функція | `src/scripts/core/11-ai-flow.js:580` |
| `aiMentorLastWait` | значення | `src/scripts/core/11-ai-flow.js:594` |
| `window.aiMentorLast` | функція | `src/scripts/core/11-ai-flow.js:595` |
| `aiMentorDigest` | функція | `src/scripts/core/11-ai-flow.js:608` |
| `window.aiMentorDigest` | значення | `src/scripts/core/11-ai-flow.js:614` |
| `window.aiMentorCtx` | значення | `src/scripts/core/11-ai-flow.js:615` |
| `aiMemSave` | функція | `src/scripts/core/11-ai-flow.js:616` |
| `aiMemAdd` | функція | `src/scripts/core/11-ai-flow.js:623` |
| `aiMoodCalc` | функція | `src/scripts/core/11-ai-flow.js:635` |
| `aiMood` | функція | `src/scripts/core/11-ai-flow.js:649` |
| `AI_CORE_SYS` | значення | `src/scripts/core/11-ai-flow.js:660` |
| `aiQuoteData` | функція | `src/scripts/core/11-ai-flow.js:689` |
| `AI_PAGES_SYS` | значення | `src/scripts/core/11-ai-flow.js:696` |
| `AI_FLOWOPS_SYS` | значення | `src/scripts/core/11-ai-flow.js:705` |
| `AI_CHAT_SYS` | значення | `src/scripts/core/11-ai-flow.js:716` |
| `aiHttpError` | функція | `src/scripts/core/11-ai-flow.js:721` |
| `aiStreamError` | функція | `src/scripts/core/11-ai-flow.js:734` |
| `aiNetDown` | функція | `src/scripts/core/11-ai-flow.js:745` |
| `aiHumanError` | функція | `src/scripts/core/11-ai-flow.js:749` |
| `aiLangDirective` | функція | `src/scripts/core/11-ai-flow.js:759` |
| `AI_MAX_TOKENS` | значення | `src/scripts/core/11-ai-flow.js:769` |
| `AI_IDLE_MS` | значення | `src/scripts/core/11-ai-flow.js:770` |
| `AI_NOSTREAM_MS` | значення | `src/scripts/core/11-ai-flow.js:775` |
| `AI_CUT_NOTE` | значення | `src/scripts/core/11-ai-flow.js:776` |
| `AI_REFUSAL_NOTE` | значення | `src/scripts/core/11-ai-flow.js:777` |
| `AI_BROKEN_NOTE` | значення | `src/scripts/core/11-ai-flow.js:778` |
| `aiLastStop` | значення | `src/scripts/core/11-ai-flow.js:779` |
| `aiTimeoutError` | функція | `src/scripts/core/11-ai-flow.js:780` |
| `aiIdleGuard` | функція | `src/scripts/core/11-ai-flow.js:789` |
| `aiCall` | функція | `src/scripts/core/11-ai-flow.js:812` |

### `src/scripts/core/12-ai-agent.js` — 131 сутностей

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
| `aiTrace` | значення | `src/scripts/core/12-ai-agent.js:421` |
| `aiPlz` | функція | `src/scripts/core/12-ai-agent.js:422` |
| `AI_TRACE_READ` | обʼєкт | `src/scripts/core/12-ai-agent.js:426` |
| `aiTraceReadMeta` | функція | `src/scripts/core/12-ai-agent.js:434` |
| `aiTraceStart` | функція | `src/scripts/core/12-ai-agent.js:452` |
| `aiTraceStep` | функція | `src/scripts/core/12-ai-agent.js:453` |
| `aiTraceEnd` | функція | `src/scripts/core/12-ai-agent.js:470` |
| `aiTraceRepaint` | функція | `src/scripts/core/12-ai-agent.js:477` |
| `aiTraceFinish` | функція | `src/scripts/core/12-ai-agent.js:483` |
| `FB_BLOCK` | обʼєкт | `src/scripts/core/12-ai-agent.js:495` |
| `aiFbDesc` | функція | `src/scripts/core/12-ai-agent.js:499` |
| `FLOW_TOOLS` | масив | `src/scripts/core/12-ai-agent.js:508` |
| `AI_AGENT_ADDON` | значення | `src/scripts/core/12-ai-agent.js:660` |
| `flowToolExec` | функція | `src/scripts/core/12-ai-agent.js:681` |
| `aiMissionLine` | функція | `src/scripts/core/12-ai-agent.js:713` |
| `aiJournalRead` | функція | `src/scripts/core/12-ai-agent.js:739` |
| `flowToolRead` | функція | `src/scripts/core/12-ai-agent.js:767` |
| `aiRemindWhen` | функція | `src/scripts/core/12-ai-agent.js:874` |
| `flowToolPlanner` | функція | `src/scripts/core/12-ai-agent.js:881` |
| `flowToolGoals` | функція | `src/scripts/core/12-ai-agent.js:994` |
| `aiPlanDateValid` | функція | `src/scripts/core/12-ai-agent.js:1106` |
| `flowToolFolderPlan` | функція | `src/scripts/core/12-ai-agent.js:1109` |
| `FB_MAXSUB` | значення | `src/scripts/core/12-ai-agent.js:1158` |
| `FB_TEXT` | обʼєкт | `src/scripts/core/12-ai-agent.js:1159` |
| `fbNorm` | функція | `src/scripts/core/12-ai-agent.js:1160` |
| `aiFbBlocks` | функція | `src/scripts/core/12-ai-agent.js:1161` |
| `aiFbDetail` | функція | `src/scripts/core/12-ai-agent.js:1170` |
| `flowToolFolderBuild` | функція | `src/scripts/core/12-ai-agent.js:1177` |
| `FE_OPS` | обʼєкт | `src/scripts/core/12-ai-agent.js:1294` |
| `feUndo` | обʼєкт | `src/scripts/core/12-ai-agent.js:1297` |
| `aiCoreLogged` | функція | `src/scripts/core/12-ai-agent.js:1300` |
| `window.aiJournalAdd` | функція | `src/scripts/core/12-ai-agent.js:1315` |
| `aiCoreSaid` | функція | `src/scripts/core/12-ai-agent.js:1325` |
| `feOne` | функція | `src/scripts/core/12-ai-agent.js:1326` |
| `feName` | функція | `src/scripts/core/12-ai-agent.js:1327` |
| `feFolder` | функція | `src/scripts/core/12-ai-agent.js:1329` |
| `feFlat` | функція | `src/scripts/core/12-ai-agent.js:1340` |
| `feTxt` | функція | `src/scripts/core/12-ai-agent.js:1345` |
| `feBlock` | функція | `src/scripts/core/12-ai-agent.js:1347` |
| `feRead` | функція | `src/scripts/core/12-ai-agent.js:1355` |
| `flowToolFolderEdit` | функція | `src/scripts/core/12-ai-agent.js:1374` |
| `aiFolderDocReady` | функція | `src/scripts/core/12-ai-agent.js:1472` |
| `aiFolderDocText` | функція | `src/scripts/core/12-ai-agent.js:1475` |
| `aiFolderDocRows` | функція | `src/scripts/core/12-ai-agent.js:1485` |
| `flowToolFolderTasks` | функція | `src/scripts/core/12-ai-agent.js:1516` |
| `aiToolConfirm` | функція | `src/scripts/core/12-ai-agent.js:1584` |
| `flowToolYearPlan` | функція | `src/scripts/core/12-ai-agent.js:1607` |
| `aiFinConfirm` | функція | `src/scripts/core/12-ai-agent.js:1630` |
| `flowToolOpDelete` | функція | `src/scripts/core/12-ai-agent.js:1637` |
| `flowToolOpEdit` | функція | `src/scripts/core/12-ai-agent.js:1654` |
| `aiUndoFinEdit` | функція | `src/scripts/core/12-ai-agent.js:1723` |
| `flowToolFinance` | функція | `src/scripts/core/12-ai-agent.js:1739` |
| `flowToolDiary` | функція | `src/scripts/core/12-ai-agent.js:1893` |
| `flowToolPatterns` | функція | `src/scripts/core/12-ai-agent.js:1951` |
| `flowToolMemory` | функція | `src/scripts/core/12-ai-agent.js:1972` |
| `aiMemGate` | функція | `src/scripts/core/12-ai-agent.js:1998` |
| `flowToolFolders` | функція | `src/scripts/core/12-ai-agent.js:2007` |
| `AI_MAIN_RE` | значення | `src/scripts/core/12-ai-agent.js:2064` |
| `aiPickModel` | функція | `src/scripts/core/12-ai-agent.js:2065` |
| `aiCacheMin` | функція | `src/scripts/core/12-ai-agent.js:2072` |
| `aiTokEst` | функція | `src/scripts/core/12-ai-agent.js:2077` |
| `aiCacheTail` | функція | `src/scripts/core/12-ai-agent.js:2082` |
| `aiUsageAdd` | функція | `src/scripts/core/12-ai-agent.js:2093` |
| `aiUsageFromReply` | функція | `src/scripts/core/12-ai-agent.js:2111` |
| `aiCallRaw` | функція | `src/scripts/core/12-ai-agent.js:2117` |
| `aiToolIsWrite` | функція | `src/scripts/core/12-ai-agent.js:2193` |
| `AI_WRITE_LIMIT` | значення | `src/scripts/core/12-ai-agent.js:2204` |
| `aiTurnWrites` | значення | `src/scripts/core/12-ai-agent.js:2205` |
| `aiTurnDone` | масив | `src/scripts/core/12-ai-agent.js:2206` |
| `aiDoneLine` | функція | `src/scripts/core/12-ai-agent.js:2210` |
| `aiToolWriteCost` | функція | `src/scripts/core/12-ai-agent.js:2228` |
| `AI_TOOL_OUT_MAX` | обʼєкт | `src/scripts/core/12-ai-agent.js:2238` |
| `aiToolOut` | функція | `src/scripts/core/12-ai-agent.js:2239` |
| `aiAgentTurn` | функція | `src/scripts/core/12-ai-agent.js:2244` |
| `aiFinMonthNet` | функція | `src/scripts/core/12-ai-agent.js:2325` |
| `aiFinCtx` | функція | `src/scripts/core/12-ai-agent.js:2333` |
| `aiCtx` | функція | `src/scripts/core/12-ai-agent.js:2353` |
| `aiFindGoal` | функція | `src/scripts/core/12-ai-agent.js:2397` |
| `aiParseBlocks` | функція | `src/scripts/core/12-ai-agent.js:2401` |
| `aiOpsCount` | функція | `src/scripts/core/12-ai-agent.js:2432` |
| `aiStreamText` | функція | `src/scripts/core/12-ai-agent.js:2437` |
| `aiOpDs` | функція | `src/scripts/core/12-ai-agent.js:2447` |
| `aiOpMatches` | функція | `src/scripts/core/12-ai-agent.js:2448` |
| `aiOpBlock` | функція | `src/scripts/core/12-ai-agent.js:2458` |
| `aiFindBlockByT` | функція | `src/scripts/core/12-ai-agent.js:2459` |
| `aiOpWarn` | функція | `src/scripts/core/12-ai-agent.js:2461` |
| `aiResolveOps` | функція | `src/scripts/core/12-ai-agent.js:2473` |
| `aiMissText` | функція | `src/scripts/core/12-ai-agent.js:2487` |
| `aiOpRow` | функція | `src/scripts/core/12-ai-agent.js:2494` |
| `aiGateOps` | функція | `src/scripts/core/12-ai-agent.js:2501` |
| `aiFindFolderKey` | функція | `src/scripts/core/12-ai-agent.js:2521` |
| `aiBuildPageBlock` | функція | `src/scripts/core/12-ai-agent.js:2529` |
| `aiApplyPages` | функція | `src/scripts/core/12-ai-agent.js:2547` |
| `aiApplyActions` | функція | `src/scripts/core/12-ai-agent.js:2570` |
| `aiCommit` | функція | `src/scripts/core/12-ai-agent.js:2660` |
| `aiUndoGoalDone` | функція | `src/scripts/core/12-ai-agent.js:2677` |
| `aiUndo` | функція | `src/scripts/core/12-ai-agent.js:2688` |

### `src/scripts/core/13-pets.js` — 16 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `FLOW_PETS` | обʼєкт | `src/scripts/core/13-pets.js:2` |
| `PETS_LEGACY_HIDDEN` | значення | `src/scripts/core/13-pets.js:55` |
| `PETS_HEROES_HIDDEN` | значення | `src/scripts/core/13-pets.js:56` |
| `petShown` | функція | `src/scripts/core/13-pets.js:57` |
| `petCur` | функція | `src/scripts/core/13-pets.js:58` |
| `petPersona` | функція | `src/scripts/core/13-pets.js:64` |
| `petSVG` | функція | `src/scripts/core/13-pets.js:65` |
| `petPickerSheet` | функція | `src/scripts/core/13-pets.js:107` |
| `petSleeping` | функція | `src/scripts/core/13-pets.js:174` |
| `petSleepSet` | функція | `src/scripts/core/13-pets.js:175` |
| `window.petWake` | функція | `src/scripts/core/13-pets.js:176` |
| `fcPos` | функція | `src/scripts/core/13-pets.js:177` |
| `fcClamp` | функція | `src/scripts/core/13-pets.js:178` |
| `fcApplyPos` | функція | `src/scripts/core/13-pets.js:183` |
| `fcBindDrag` | функція | `src/scripts/core/13-pets.js:189` |
| `fcBurst` | функція | `src/scripts/core/13-pets.js:227` |

### `src/scripts/core/14-react.js` — 43 сутностей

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
| `FC_SAY` | обʼєкт | `src/scripts/core/14-react.js:230` |
| `fcSayPick` | функція | `src/scripts/core/14-react.js:248` |
| `fcSayTimer` | значення | `src/scripts/core/14-react.js:261` |
| `fcSayHide` | функція | `src/scripts/core/14-react.js:262` |
| `fcSayShow` | функція | `src/scripts/core/14-react.js:263` |
| `fcSayStart` | функція | `src/scripts/core/14-react.js:295` |
| `flowCapRender` | функція | `src/scripts/core/14-react.js:300` |
| `fcCheckOverlap` | функція | `src/scripts/core/14-react.js:331` |
| `window.fcCheckOverlap` | значення | `src/scripts/core/14-react.js:332` |
| `petHidden` | функція | `src/scripts/core/14-react.js:334` |
| `petHiddenSet` | функція | `src/scripts/core/14-react.js:335` |
| `t` | значення | `src/scripts/core/14-react.js:340` |
| `sched` | функція | `src/scripts/core/14-react.js:341` |

### `src/scripts/core/15-flow-spot.js` — 148 сутностей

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
| `aiClose` | функція | `src/scripts/core/15-flow-spot.js:235` |
| `AIW_MODES` | масив | `src/scripts/core/15-flow-spot.js:255` |
| `AIW_SVG` | функція | `src/scripts/core/15-flow-spot.js:256` |
| `AIW_BTNS` | масив | `src/scripts/core/15-flow-spot.js:257` |
| `aiWinMode` | значення | `src/scripts/core/15-flow-spot.js:263` |
| `aiWide` | функція | `src/scripts/core/15-flow-spot.js:267` |
| `aiColEff` | функція | `src/scripts/core/15-flow-spot.js:269` |
| `aiWinApply` | функція | `src/scripts/core/15-flow-spot.js:270` |
| `aiWinSet` | функція | `src/scripts/core/15-flow-spot.js:283` |
| `aiWinMinimize` | функція | `src/scripts/core/15-flow-spot.js:289` |
| `aiDotShow` | функція | `src/scripts/core/15-flow-spot.js:290` |
| `aiColCycle` | функція | `src/scripts/core/15-flow-spot.js:301` |
| `aiWinGripBind` | функція | `src/scripts/core/15-flow-spot.js:308` |
| `aiChatsFocusSearch` | функція | `src/scripts/core/15-flow-spot.js:333` |
| `aiChatsQ` | значення | `src/scripts/core/15-flow-spot.js:342` |
| `aiChatsGrpClosed` | обʼєкт | `src/scripts/core/15-flow-spot.js:343` |
| `aiConvTitle` | функція | `src/scripts/core/15-flow-spot.js:344` |
| `aiChatsToggle` | функція | `src/scripts/core/15-flow-spot.js:349` |
| `aiChatsOpen` | функція | `src/scripts/core/15-flow-spot.js:355` |
| `aiChatsAfterSwitch` | функція | `src/scripts/core/15-flow-spot.js:365` |
| `aiChatsContinue` | функція | `src/scripts/core/15-flow-spot.js:373` |
| `aiChatsNew` | функція | `src/scripts/core/15-flow-spot.js:385` |
| `aiChatsRow` | функція | `src/scripts/core/15-flow-spot.js:391` |
| `aiChatsAgo` | функція | `src/scripts/core/15-flow-spot.js:397` |
| `AIC_IC` | обʼєкт | `src/scripts/core/15-flow-spot.js:401` |
| `aiChatsIc` | функція | `src/scripts/core/15-flow-spot.js:409` |
| `aiChatsSnip` | функція | `src/scripts/core/15-flow-spot.js:415` |
| `aiChatsMark` | функція | `src/scripts/core/15-flow-spot.js:421` |
| `aiChatsRender` | функція | `src/scripts/core/15-flow-spot.js:436` |
| `window.aiChatsRender` | значення | `src/scripts/core/15-flow-spot.js:490` |
| `aiChatsDragBind` | функція | `src/scripts/core/15-flow-spot.js:492` |
| `aiChatsLinkSheet` | функція | `src/scripts/core/15-flow-spot.js:515` |
| `aiChatsGroupSheet` | функція | `src/scripts/core/15-flow-spot.js:535` |
| `AIC_COLORS` | масив | `src/scripts/core/15-flow-spot.js:543` |
| `aiChatsMenu` | функція | `src/scripts/core/15-flow-spot.js:544` |
| `aiDayPct` | функція | `src/scripts/core/15-flow-spot.js:563` |
| `aiVoiceOn` | значення | `src/scripts/core/15-flow-spot.js:570` |
| `aiSpeakStop` | функція | `src/scripts/core/15-flow-spot.js:574` |
| `aiSpeak` | функція | `src/scripts/core/15-flow-spot.js:575` |
| `aiVoiceToggle` | функція | `src/scripts/core/15-flow-spot.js:617` |
| `aiRenderHead` | функція | `src/scripts/core/15-flow-spot.js:624` |
| `aiClearAsk` | функція | `src/scripts/core/15-flow-spot.js:682` |
| `aiMoreSheet` | функція | `src/scripts/core/15-flow-spot.js:687` |
| `aiMemSheet` | функція | `src/scripts/core/15-flow-spot.js:720` |
| `aiRenderViews` | функція | `src/scripts/core/15-flow-spot.js:742` |
| `aiTurnTs` | значення | `src/scripts/core/15-flow-spot.js:751` |
| `aiLogHTML` | функція | `src/scripts/core/15-flow-spot.js:752` |
| `aiTlHTML` | функція | `src/scripts/core/15-flow-spot.js:765` |
| `aiActsHTML` | функція | `src/scripts/core/15-flow-spot.js:788` |
| `aiTraceLiveHTML` | функція | `src/scripts/core/15-flow-spot.js:828` |
| `aiTraceRowHTML` | функція | `src/scripts/core/15-flow-spot.js:835` |
| `AI_SHELF_GO` | обʼєкт | `src/scripts/core/15-flow-spot.js:842` |
| `aiShelfMainGoal` | функція | `src/scripts/core/15-flow-spot.js:843` |
| `aiShelfCardData` | функція | `src/scripts/core/15-flow-spot.js:851` |
| `aiShelfCardsHTML` | функція | `src/scripts/core/15-flow-spot.js:870` |
| `aiWireBody` | функція | `src/scripts/core/15-flow-spot.js:881` |
| `aiNoteChunks` | функція | `src/scripts/core/15-flow-spot.js:911` |
| `aiToFolderPick` | функція | `src/scripts/core/15-flow-spot.js:922` |
| `AI_TPL` | масив | `src/scripts/core/15-flow-spot.js:938` |
| `aiTplHTML` | функція | `src/scripts/core/15-flow-spot.js:943` |
| `aiTplStart` | функція | `src/scripts/core/15-flow-spot.js:947` |
| `aiChipsHTML` | функція | `src/scripts/core/15-flow-spot.js:958` |
| `AI_SVG` | обʼєкт | `src/scripts/core/15-flow-spot.js:964` |
| `AI_ICO` | обʼєкт | `src/scripts/core/15-flow-spot.js:972` |
| `aiIco` | функція | `src/scripts/core/15-flow-spot.js:995` |
| `aiMD` | функція | `src/scripts/core/15-flow-spot.js:1004` |
| `aiBusyHTML` | функція | `src/scripts/core/15-flow-spot.js:1021` |
| `aiSlashHide` | функція | `src/scripts/core/15-flow-spot.js:1029` |
| `aiSlashShow` | функція | `src/scripts/core/15-flow-spot.js:1030` |
| `aiAttachRender` | функція | `src/scripts/core/15-flow-spot.js:1045` |
| `aiImgShrink` | функція | `src/scripts/core/15-flow-spot.js:1057` |
| `aiFileB64` | функція | `src/scripts/core/15-flow-spot.js:1074` |
| `aiPickFile` | функція | `src/scripts/core/15-flow-spot.js:1082` |
| `aiPlusSheet` | функція | `src/scripts/core/15-flow-spot.js:1108` |
| `aiPromptsSheet` | функція | `src/scripts/core/15-flow-spot.js:1128` |
| `aiPromptEdit` | функція | `src/scripts/core/15-flow-spot.js:1147` |
| `aiEnvKpi` | функція | `src/scripts/core/15-flow-spot.js:1164` |
| `aiPlanCardHTML` | функція | `src/scripts/core/15-flow-spot.js:1172` |
| `aiActionReview` | значення | `src/scripts/core/15-flow-spot.js:1198` |
| `aiMountActionCard` | функція | `src/scripts/core/15-flow-spot.js:1199` |
| `aiReviewActions` | функція | `src/scripts/core/15-flow-spot.js:1209` |
| `aiShowActionReceipt` | функція | `src/scripts/core/15-flow-spot.js:1277` |
| `aiRenderBody` | функція | `src/scripts/core/15-flow-spot.js:1290` |
| `AI_SKILLS` | обʼєкт | `src/scripts/core/15-flow-spot.js:1357` |
| `aiSkillFor` | функція | `src/scripts/core/15-flow-spot.js:1369` |
| `AI_MENTOR_ROLES` | масив | `src/scripts/core/15-flow-spot.js:1378` |
| `aiMentorOpen` | функція | `src/scripts/core/15-flow-spot.js:1386` |
| `window.aiMentorOpen` | значення | `src/scripts/core/15-flow-spot.js:1399` |
| `aiMentorBarHTML` | функція | `src/scripts/core/15-flow-spot.js:1400` |
| `aiMentorEmptyHTML` | функція | `src/scripts/core/15-flow-spot.js:1412` |
| `aiMentorBind` | функція | `src/scripts/core/15-flow-spot.js:1424` |
| `aiMentorWeekStats` | функція | `src/scripts/core/15-flow-spot.js:1433` |
| `aiMentorWeekly` | функція | `src/scripts/core/15-flow-spot.js:1443` |
| `aiMentorRoleSheet` | функція | `src/scripts/core/15-flow-spot.js:1465` |
| `aiSumBusy` | значення | `src/scripts/core/15-flow-spot.js:1491` |
| `aiMaybeSummarize` | функція | `src/scripts/core/15-flow-spot.js:1492` |
| `AI_UI_FULL` | значення | `src/scripts/core/15-flow-spot.js:1516` |
| `aiChatSend` | функція | `src/scripts/core/15-flow-spot.js:1539` |
| `aiEngineSend` | функція | `src/scripts/core/15-flow-spot.js:1540` |
| `aiRec` | значення | `src/scripts/core/15-flow-spot.js:1681` |
| `aiMicUI` | функція | `src/scripts/core/15-flow-spot.js:1682` |
| `aiMicToggle` | функція | `src/scripts/core/15-flow-spot.js:1683` |
| `aiTranscribeBlob` | функція | `src/scripts/core/15-flow-spot.js:1721` |
| `aiTranscribe` | функція | `src/scripts/core/15-flow-spot.js:1744` |
| `window.aiChatSheet` | значення | `src/scripts/core/15-flow-spot.js:1748` |
| `plStreak` | функція | `src/scripts/core/15-flow-spot.js:1750` |
| `heroWeekDays` | функція | `src/scripts/core/15-flow-spot.js:1770` |
| `heroMonthDays` | функція | `src/scripts/core/15-flow-spot.js:1787` |
| `heroDayWord` | функція | `src/scripts/core/15-flow-spot.js:1796` |
| `renderHeroStreak` | функція | `src/scripts/core/15-flow-spot.js:1802` |
| `plBlocksDisplay` | функція | `src/scripts/core/15-flow-spot.js:1827` |
| `plFolderComplete` | функція | `src/scripts/core/15-flow-spot.js:1841` |
| `DOW_UA` | масив | `src/scripts/core/15-flow-spot.js:1846` |
| `plRuleDowsLabel` | функція | `src/scripts/core/15-flow-spot.js:1847` |
| `plFolderAddBlock` | функція | `src/scripts/core/15-flow-spot.js:1856` |
| `plFolderDaySheet` | функція | `src/scripts/core/15-flow-spot.js:1862` |
| `plFolderMonthSheet` | функція | `src/scripts/core/15-flow-spot.js:1917` |
| `plMxSchedule` | функція | `src/scripts/core/15-flow-spot.js:1979` |
| `plSlotTask` | функція | `src/scripts/core/15-flow-spot.js:1993` |
| `plBlockEnd` | функція | `src/scripts/core/15-flow-spot.js:2007` |
| `plTaskCard` | функція | `src/scripts/core/15-flow-spot.js:2008` |
| `plAdd` | функція | `src/scripts/core/15-flow-spot.js:2031` |
| `plAddBlockAt` | функція | `src/scripts/core/15-flow-spot.js:2058` |
| `plLinkTag` | функція | `src/scripts/core/15-flow-spot.js:2063` |
| `plScheduleStep` | функція | `src/scripts/core/15-flow-spot.js:2071` |
| `plMicroBlock` | функція | `src/scripts/core/15-flow-spot.js:2088` |
| `plCompleteBlock` | функція | `src/scripts/core/15-flow-spot.js:2101` |
| `plUncompleteEffects` | функція | `src/scripts/core/15-flow-spot.js:2158` |
| `plToast` | функція | `src/scripts/core/15-flow-spot.js:2175` |
| `plBlockSheet` | функція | `src/scripts/core/15-flow-spot.js:2183` |
| `plEditBlock` | функція | `src/scripts/core/15-flow-spot.js:2418` |
| `plRangeSheet` | функція | `src/scripts/core/15-flow-spot.js:2421` |

### `src/scripts/core/16-dashboard.js` — 88 сутностей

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
| `setFolderView` | функція | `src/scripts/core/16-dashboard.js:36` |
| `R` | значення | `src/scripts/core/16-dashboard.js:44` |
| `moveOrderItem` | функція | `src/scripts/core/16-dashboard.js:47` |
| `enableFolderDrag` | функція | `src/scripts/core/16-dashboard.js:54` |
| `FC3_IC` | обʼєкт | `src/scripts/core/16-dashboard.js:204` |
| `fc3Svg` | функція | `src/scripts/core/16-dashboard.js:208` |
| `fc3Meta` | функція | `src/scripts/core/16-dashboard.js:210` |
| `fc3Ring` | функція | `src/scripts/core/16-dashboard.js:226` |
| `fc3RingBind` | функція | `src/scripts/core/16-dashboard.js:237` |
| `fc3Tile` | функція | `src/scripts/core/16-dashboard.js:252` |
| `fc3GroupRow` | функція | `src/scripts/core/16-dashboard.js:298` |
| `fc3Add` | функція | `src/scripts/core/16-dashboard.js:315` |
| `prioHeadLast` | значення | `src/scripts/core/16-dashboard.js:322` |
| `prioHeadReset` | функція | `src/scripts/core/16-dashboard.js:323` |
| `prioHeadMaybe` | функція | `src/scripts/core/16-dashboard.js:324` |
| `renderFolderCovers` | функція | `src/scripts/core/16-dashboard.js:330` |
| `openFolderFromList` | функція | `src/scripts/core/16-dashboard.js:362` |
| `addFolderOpenButton` | функція | `src/scripts/core/16-dashboard.js:368` |
| `renderFolderTools` | функція | `src/scripts/core/16-dashboard.js:377` |
| `renderDashboard` | функція | `src/scripts/core/16-dashboard.js:448` |
| `inputModal` | функція | `src/scripts/core/16-dashboard.js:569` |
| `createFolder` | функція | `src/scripts/core/16-dashboard.js:619` |
| `groupKids` | функція | `src/scripts/core/16-dashboard.js:642` |
| `hideFolderHint` | функція | `src/scripts/core/16-dashboard.js:646` |
| `isFolderGroup` | функція | `src/scripts/core/16-dashboard.js:651` |
| `window.isFolderGroup` | значення | `src/scripts/core/16-dashboard.js:652` |
| `fgIcon` | функція | `src/scripts/core/16-dashboard.js:653` |
| `fgSub` | функція | `src/scripts/core/16-dashboard.js:656` |
| `fgToast` | функція | `src/scripts/core/16-dashboard.js:663` |
| `fgSheet` | функція | `src/scripts/core/16-dashboard.js:664` |
| `openFolderGroup` | функція | `src/scripts/core/16-dashboard.js:676` |
| `GVIEW` | обʼєкт | `src/scripts/core/16-dashboard.js:709` |
| `gviewOf` | функція | `src/scripts/core/16-dashboard.js:710` |
| `openGroupAsChosen` | функція | `src/scripts/core/16-dashboard.js:711` |
| `window.openGroupAsChosen` | значення | `src/scripts/core/16-dashboard.js:718` |
| `openFolderGroupSpace` | функція | `src/scripts/core/16-dashboard.js:721` |
| `openFolderGroupIOS` | функція | `src/scripts/core/16-dashboard.js:765` |
| `openGroupViewSheet` | функція | `src/scripts/core/16-dashboard.js:786` |
| `openFolderPrioSheet` | функція | `src/scripts/core/16-dashboard.js:803` |
| `openFolderGroupAdd` | функція | `src/scripts/core/16-dashboard.js:824` |
| `openNewFolderChoice` | функція | `src/scripts/core/16-dashboard.js:842` |
| `openFolderMerge` | функція | `src/scripts/core/16-dashboard.js:858` |
| `FV_PREV` | обʼєкт | `src/scripts/core/16-dashboard.js:903` |
| `openFolderViewSheet` | функція | `src/scripts/core/16-dashboard.js:911` |
| `pgBarFolder` | функція | `src/scripts/core/16-dashboard.js:960` |
| `pgBarSwitchGroup` | функція | `src/scripts/core/16-dashboard.js:962` |
| `pgBarSync` | функція | `src/scripts/core/16-dashboard.js:967` |
| `pgBarHasCond` | функція | `src/scripts/core/16-dashboard.js:981` |
| `pgBarSwitchSheet` | функція | `src/scripts/core/16-dashboard.js:988` |
| `pgDocStripHTML` | функція | `src/scripts/core/16-dashboard.js:1009` |
| `pgDocStripBind` | функція | `src/scripts/core/16-dashboard.js:1019` |
| `pgBarMoreSheet` | функція | `src/scripts/core/16-dashboard.js:1027` |
| `pgBarInit` | функція | `src/scripts/core/16-dashboard.js:1038` |
| `createProjectFolder` | функція | `src/scripts/core/16-dashboard.js:1061` |
| `openPhotoCropEditor` | функція | `src/scripts/core/16-dashboard.js:1089` |
| `FM_IC` | обʼєкт | `src/scripts/core/16-dashboard.js:1161` |
| `fmIc` | функція | `src/scripts/core/16-dashboard.js:1182` |
| `fmRow` | функція | `src/scripts/core/16-dashboard.js:1183` |
| `FM_TYPE` | обʼєкт | `src/scripts/core/16-dashboard.js:1184` |
| `fmSwRow` | функція | `src/scripts/core/16-dashboard.js:1189` |
| `FM_VIEW` | масив | `src/scripts/core/16-dashboard.js:1190` |
| `openFolderMenu` | функція | `src/scripts/core/16-dashboard.js:1191` |
| `fmSwSet` | функція | `src/scripts/core/16-dashboard.js:1266` |
| `fmDocText` | функція | `src/scripts/core/16-dashboard.js:1269` |
| `fmCopyText` | функція | `src/scripts/core/16-dashboard.js:1289` |
| `fmPhotoData` | функція | `src/scripts/core/16-dashboard.js:1306` |
| `fmDupBusy` | значення | `src/scripts/core/16-dashboard.js:1316` |
| `fmDuplicate` | функція | `src/scripts/core/16-dashboard.js:1317` |
| `fmCopyTree` | функція | `src/scripts/core/16-dashboard.js:1357` |
| `fmSetView` | функція | `src/scripts/core/16-dashboard.js:1422` |
| `openFolderLook` | функція | `src/scripts/core/16-dashboard.js:1431` |
| `openFolderType` | функція | `src/scripts/core/16-dashboard.js:1447` |
| `closeFolderMenu` | функція | `src/scripts/core/16-dashboard.js:1469` |
| `openFolderIconPicker` | функція | `src/scripts/core/16-dashboard.js:1478` |
| `folderPathName` | функція | `src/scripts/core/16-dashboard.js:1513` |
| `openFolderMovePicker` | функція | `src/scripts/core/16-dashboard.js:1515` |
| `folderAction` | функція | `src/scripts/core/16-dashboard.js:1556` |
| `pickFolderPhoto` | функція | `src/scripts/core/16-dashboard.js:1612` |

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
| `WK_MONTHS` | масив | `src/scripts/core/20-work.js:40` |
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

### `src/scripts/core/22-diary.js` — 109 сутностей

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
| `DIA_MONTHS` | масив | `src/scripts/core/22-diary.js:16` |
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
| `window.flowSearchDiary` | функція | `src/scripts/core/22-diary.js:145` |
| `diaShowTab` | функція | `src/scripts/core/22-diary.js:153` |
| `diaMoodOf` | функція | `src/scripts/core/22-diary.js:166` |
| `diaSetMood` | функція | `src/scripts/core/22-diary.js:173` |
| `diaRenderStreak` | функція | `src/scripts/core/22-diary.js:181` |
| `renderDiary` | функція | `src/scripts/core/22-diary.js:189` |
| `window.renderDiary` | значення | `src/scripts/core/22-diary.js:267` |
| `diaWeekDss` | функція | `src/scripts/core/22-diary.js:306` |
| `diaWeekAvg` | функція | `src/scripts/core/22-diary.js:307` |
| `renderDiaView` | функція | `src/scripts/core/22-diary.js:308` |
| `diaMonthCur` | значення | `src/scripts/core/22-diary.js:361` |
| `diaRenderMonth` | функція | `src/scripts/core/22-diary.js:362` |
| `diaMonthShift` | функція | `src/scripts/core/22-diary.js:385` |
| `diaWeekAnalyze` | функція | `src/scripts/core/22-diary.js:394` |
| `diaMoodBusy` | значення | `src/scripts/core/22-diary.js:428` |
| `diaMoodBatch` | функція | `src/scripts/core/22-diary.js:429` |
| `diaShelf` | функція | `src/scripts/core/22-diary.js:463` |
| `diaBookName` | функція | `src/scripts/core/22-diary.js:469` |
| `diaCreateBook` | функція | `src/scripts/core/22-diary.js:470` |
| `window.__diaBooksApplyRemote` | функція | `src/scripts/core/22-diary.js:483` |
| `diaFolderOf` | функція | `src/scripts/core/22-diary.js:523` |
| `diaBooksForFolder` | функція | `src/scripts/core/22-diary.js:524` |
| `diaBookSetFolder` | функція | `src/scripts/core/22-diary.js:525` |
| `diaBookLast` | функція | `src/scripts/core/22-diary.js:532` |
| `diaNewBookInFolder` | функція | `src/scripts/core/22-diary.js:538` |
| `diaPickBookForFolder` | функція | `src/scripts/core/22-diary.js:549` |
| `window.diaBooksForFolder` | значення | `src/scripts/core/22-diary.js:558` |
| `window.diaMoodLabel` | функція | `src/scripts/core/22-diary.js:561` |
| `diaFolderStats` | функція | `src/scripts/core/22-diary.js:565` |
| `window.diaFolderStats` | значення | `src/scripts/core/22-diary.js:592` |
| `diaN1` | функція | `src/scripts/core/22-diary.js:593` |
| `window.diaN1` | значення | `src/scripts/core/22-diary.js:594` |
| `diaChartSVG` | функція | `src/scripts/core/22-diary.js:596` |
| `danDays` | значення | `src/scripts/core/22-diary.js:608` |
| `diaAnalysisOpen` | функція | `src/scripts/core/22-diary.js:609` |
| `window.diaAnalysisOpen` | значення | `src/scripts/core/22-diary.js:645` |
| `window.diaFolderDigest` | функція | `src/scripts/core/22-diary.js:646` |
| `window.diaBookLast` | значення | `src/scripts/core/22-diary.js:658` |
| `window.diaNewBookInFolder` | значення | `src/scripts/core/22-diary.js:659` |
| `window.diaPickBookForFolder` | значення | `src/scripts/core/22-diary.js:660` |
| `diaUpsertEntry` | функція | `src/scripts/core/22-diary.js:662` |
| `goDiaryBook` | функція | `src/scripts/core/22-diary.js:670` |
| `window.goDiaryBook` | значення | `src/scripts/core/22-diary.js:671` |
| `DIA_I_FOLDER` | значення | `src/scripts/core/22-diary.js:674` |
| `DIA_BOOK_EMOJIS` | масив | `src/scripts/core/22-diary.js:675` |
| `DIA_BOOK_COLORS` | масив | `src/scripts/core/22-diary.js:676` |
| `diaNewEmoji` | значення | `src/scripts/core/22-diary.js:677` |
| `renderDiaBooks` | функція | `src/scripts/core/22-diary.js:678` |
| `diaBookMonth` | значення | `src/scripts/core/22-diary.js:711` |
| `diaBookOpenId` | значення | `src/scripts/core/22-diary.js:712` |
| `renderDiaBook` | функція | `src/scripts/core/22-diary.js:713` |
| `DIA_DMOODS` | масив | `src/scripts/core/22-diary.js:774` |
| `diaEn` | функція | `src/scripts/core/22-diary.js:778` |
| `diaMoodLabel` | функція | `src/scripts/core/22-diary.js:779` |
| `DIA_PARSE_TOOL` | обʼєкт | `src/scripts/core/22-diary.js:780` |
| `diaParsing` | обʼєкт | `src/scripts/core/22-diary.js:787` |
| `diaCleanData` | функція | `src/scripts/core/22-diary.js:789` |
| `diaFindEntry` | функція | `src/scripts/core/22-diary.js:798` |
| `diaRerenderBook` | функція | `src/scripts/core/22-diary.js:799` |
| `DIA_PARSE_MODEL` | значення | `src/scripts/core/22-diary.js:801` |
| `diaParseEntry` | функція | `src/scripts/core/22-diary.js:802` |
| `diaDataHTML` | функція | `src/scripts/core/22-diary.js:841` |
| `diaDataSheet` | функція | `src/scripts/core/22-diary.js:854` |
| `diaRec` | значення | `src/scripts/core/22-diary.js:940` |
| `diaFmtDur` | функція | `src/scripts/core/22-diary.js:941` |
| `diaPlayAudio` | функція | `src/scripts/core/22-diary.js:942` |
| `diaRecord` | функція | `src/scripts/core/22-diary.js:943` |
| `window.diaRecord` | значення | `src/scripts/core/22-diary.js:974` |
| `diaBookRec` | значення | `src/scripts/core/22-diary.js:978` |
| `diaBookRecord` | функція | `src/scripts/core/22-diary.js:979` |

### `src/scripts/core/22a-blocks.js` — 8 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `BLOCKS` | масив | `src/scripts/core/22a-blocks.js:32` |
| `BLOCKS_OLD` | обʼєкт | `src/scripts/core/22a-blocks.js:86` |
| `blkLang` | функція | `src/scripts/core/22a-blocks.js:95` |
| `blkDef` | функція | `src/scripts/core/22a-blocks.js:96` |
| `blkId` | функція | `src/scripts/core/22a-blocks.js:110` |
| `blkNote` | функція | `src/scripts/core/22a-blocks.js:111` |
| `blkInBoard` | функція | `src/scripts/core/22a-blocks.js:112` |
| `blkMake` | функція | `src/scripts/core/22a-blocks.js:113` |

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

### `src/scripts/core/27-canvas.js` — 42 сутностей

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
| `applyFolderOrderRaw` | функція | `src/scripts/core/27-canvas.js:298` |
| `loadInFlight` | значення | `src/scripts/core/27-canvas.js:308` |
| `load` | функція | `src/scripts/core/27-canvas.js:309` |
| `loadOnce` | функція | `src/scripts/core/27-canvas.js:314` |
| `vv` | значення | `src/scripts/core/27-canvas.js:549` |
| `FIELD` | значення | `src/scripts/core/27-canvas.js:550` |
| `isField` | функція | `src/scripts/core/27-canvas.js:552` |
| `kbHeight` | функція | `src/scripts/core/27-canvas.js:557` |
| `kbSettle` | значення | `src/scripts/core/27-canvas.js:563` |
| `syncKb` | функція | `src/scripts/core/27-canvas.js:564` |
| `unshift` | функція | `src/scripts/core/27-canvas.js:577` |
| `DOCKED` | значення | `src/scripts/core/27-canvas.js:584` |
| `BARS` | значення | `src/scripts/core/27-canvas.js:587` |
| `scroller` | функція | `src/scripts/core/27-canvas.js:589` |
| `inFixed` | функція | `src/scripts/core/27-canvas.js:596` |
| `caretRect` | функція | `src/scripts/core/27-canvas.js:603` |
| `ensureVisible` | функція | `src/scripts/core/27-canvas.js:612` |
| `liftEl` | значення | `src/scripts/core/27-canvas.js:649` |
| `liftTarget` | функція | `src/scripts/core/27-canvas.js:650` |
| `liftDrop` | функція | `src/scripts/core/27-canvas.js:657` |
| `kbRoot` | функція | `src/scripts/core/27-canvas.js:666` |
| `liftApply` | функція | `src/scripts/core/27-canvas.js:677` |
| `lift` | функція | `src/scripts/core/27-canvas.js:710` |
| `liftWatch` | функція | `src/scripts/core/27-canvas.js:711` |
| `typeT` | значення | `src/scripts/core/27-canvas.js:721` |
| `VISION_FKEY` | значення | `src/scripts/core/27-canvas.js:748` |
| `migrateFolderPhotosOnce` | функція | `src/scripts/core/27-canvas.js:755` |
| `removeSystemSeedFoldersOnce` | функція | `src/scripts/core/27-canvas.js:773` |

### `src/scripts/core/28-vision.js` — 3 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `VZKEY` | значення | `src/scripts/core/28-vision.js:5` |
| `vzData` | обʼєкт | `src/scripts/core/28-vision.js:6` |
| `vzNorm` | функція | `src/scripts/core/28-vision.js:8` |

### `src/scripts/core/29-more-screen.js` — 34 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `LITE_DOORS` | масив | `src/scripts/core/29-more-screen.js:12` |
| `ico` | функція | `src/scripts/core/29-more-screen.js:17` |
| `chev` | функція | `src/scripts/core/29-more-screen.js:18` |
| `rowHTML` | функція | `src/scripts/core/29-more-screen.js:19` |
| `renderMore` | функція | `src/scripts/core/29-more-screen.js:24` |
| `CAP_D` | масив | `src/scripts/core/29-more-screen.js:44` |
| `capSub` | функція | `src/scripts/core/29-more-screen.js:45` |
| `capSheet` | функція | `src/scripts/core/29-more-screen.js:46` |
| `MSEC` | масив | `src/scripts/core/29-more-screen.js:65` |
| `moreIsWide` | функція | `src/scripts/core/29-more-screen.js:67` |
| `renderMoreIndex` | функція | `src/scripts/core/29-more-screen.js:68` |
| `moreShowSection` | функція | `src/scripts/core/29-more-screen.js:76` |
| `window.moreShowSection` | значення | `src/scripts/core/29-more-screen.js:85` |
| `moreSearchHit` | функція | `src/scripts/core/29-more-screen.js:91` |
| `moreSearchApply` | функція | `src/scripts/core/29-more-screen.js:96` |
| `openMoreSheet` | функція | `src/scripts/core/29-more-screen.js:125` |
| `goMore` | функція | `src/scripts/core/29-more-screen.js:137` |
| `window.goMore` | значення | `src/scripts/core/29-more-screen.js:144` |
| `escA` | функція | `src/scripts/core/29-more-screen.js:147` |
| `safeImgA` | функція | `src/scripts/core/29-more-screen.js:148` |
| `readAvatarFile` | функція | `src/scripts/core/29-more-screen.js:150` |
| `syncLabel` | функція | `src/scripts/core/29-more-screen.js:171` |
| `flowStorageInfo` | функція | `src/scripts/core/29-more-screen.js:189` |
| `fmtMem` | функція | `src/scripts/core/29-more-screen.js:198` |
| `fillMemRow` | функція | `src/scripts/core/29-more-screen.js:199` |
| `renderAccount` | функція | `src/scripts/core/29-more-screen.js:214` |
| `window.renderAccount` | значення | `src/scripts/core/29-more-screen.js:628` |
| `maskMail` | функція | `src/scripts/core/29-more-screen.js:635` |
| `foreignWipe` | функція | `src/scripts/core/29-more-screen.js:636` |
| `foreignAsk` | функція | `src/scripts/core/29-more-screen.js:651` |
| `window.flowForeignAsk` | значення | `src/scripts/core/29-more-screen.js:661` |
| `hm` | значення | `src/scripts/core/29-more-screen.js:674` |
| `na` | функція | `src/scripts/core/29-more-screen.js:675` |
| `nm` | значення | `src/scripts/core/29-more-screen.js:676` |

### `src/scripts/core/30-dev-gate.js` — 5 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `UP_DEV_HASH` | значення | `src/scripts/core/30-dev-gate.js:9` |
| `upDevProbe` | значення | `src/scripts/core/30-dev-gate.js:10` |
| `upDevOn` | функція | `src/scripts/core/30-dev-gate.js:13` |
| `upSha256` | функція | `src/scripts/core/30-dev-gate.js:31` |
| `window.upDevOn` | значення | `src/scripts/core/30-dev-gate.js:37` |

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
| `chRec` | значення | `src/scripts/core/35-channel.js:19` |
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
| `chHM` | функція | `src/scripts/core/35-channel.js:88` |
| `chItems` | функція | `src/scripts/core/35-channel.js:91` |
| `chPhotos` | функція | `src/scripts/core/35-channel.js:98` |
| `goChat` | функція | `src/scripts/core/35-channel.js:110` |
| `goChannel` | функція | `src/scripts/core/35-channel.js:123` |
| `chBack` | функція | `src/scripts/core/35-channel.js:128` |
| `chScrollBottom` | функція | `src/scripts/core/35-channel.js:139` |
| `chFitFeed` | функція | `src/scripts/core/35-channel.js:145` |
| `renderChannel` | функція | `src/scripts/core/35-channel.js:150` |
| `chCoverApi` | функція | `src/scripts/core/35-channel.js:159` |
| `chSubText` | функція | `src/scripts/core/35-channel.js:161` |
| `chSyncSub` | функція | `src/scripts/core/35-channel.js:168` |
| `renderChCover` | функція | `src/scripts/core/35-channel.js:169` |
| `chCoverSheet` | функція | `src/scripts/core/35-channel.js:192` |
| `chMoreSheet` | функція | `src/scripts/core/35-channel.js:208` |
| `renderChChips` | функція | `src/scripts/core/35-channel.js:214` |
| `chOpenFolder` | функція | `src/scripts/core/35-channel.js:243` |
| `chFolderChipSheet` | функція | `src/scripts/core/35-channel.js:249` |
| `chAttachLongPress` | функція | `src/scripts/core/35-channel.js:261` |
| `renderChFeed` | функція | `src/scripts/core/35-channel.js:271` |
| `chAppendFeed` | функція | `src/scripts/core/35-channel.js:308` |
| `chEagerPhotos` | функція | `src/scripts/core/35-channel.js:326` |
| `chBubble` | функція | `src/scripts/core/35-channel.js:331` |
| `chAiSync` | функція | `src/scripts/core/35-channel.js:378` |
| `chAiCollect` | функція | `src/scripts/core/35-channel.js:395` |
| `chAiSummarize` | функція | `src/scripts/core/35-channel.js:421` |
| `chBindFeed` | функція | `src/scripts/core/35-channel.js:464` |
| `chJumpTo` | функція | `src/scripts/core/35-channel.js:486` |
| `chRecordSheet` | функція | `src/scripts/core/35-channel.js:498` |
| `chEditRecord` | функція | `src/scripts/core/35-channel.js:517` |
| `chCopyToFolder` | функція | `src/scripts/core/35-channel.js:538` |
| `chPickCopyTarget` | функція | `src/scripts/core/35-channel.js:545` |
| `chDeleteRecord` | функція | `src/scripts/core/35-channel.js:554` |
| `chInitComposer` | функція | `src/scripts/core/35-channel.js:563` |
| `chAutoGrow` | функція | `src/scripts/core/35-channel.js:608` |
| `chSyncSend` | функція | `src/scripts/core/35-channel.js:609` |
| `chSetMode` | функція | `src/scripts/core/35-channel.js:615` |
| `chToggleTray` | функція | `src/scripts/core/35-channel.js:621` |
| `chPushBlock` | функція | `src/scripts/core/35-channel.js:627` |
| `chSend` | функція | `src/scripts/core/35-channel.js:634` |
| `chPickFile` | функція | `src/scripts/core/35-channel.js:647` |
| `chShrink` | функція | `src/scripts/core/35-channel.js:653` |
| `chVoice` | функція | `src/scripts/core/35-channel.js:664` |
| `chSheet` | функція | `src/scripts/core/35-channel.js:695` |

### `src/scripts/core/36-chats.js` — 184 сутностей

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
| `pgHasSubsBlock` | функція | `src/scripts/core/36-chats.js:855` |
| `pgSubHTML` | функція | `src/scripts/core/36-chats.js:858` |
| `pgSubOpen` | функція | `src/scripts/core/36-chats.js:864` |
| `pgSubNew` | функція | `src/scripts/core/36-chats.js:865` |
| `FH_I` | обʼєкт | `src/scripts/core/36-chats.js:872` |
| `fhBridge` | функція | `src/scripts/core/36-chats.js:876` |
| `fhWalk` | функція | `src/scripts/core/36-chats.js:877` |
| `fhStats` | функція | `src/scripts/core/36-chats.js:879` |
| `fhTx` | функція | `src/scripts/core/36-chats.js:890` |
| `fhRichTx` | функція | `src/scripts/core/36-chats.js:892` |
| `fhPlain` | функція | `src/scripts/core/36-chats.js:894` |
| `fhLabel` | функція | `src/scripts/core/36-chats.js:895` |
| `fhCoverStyle` | функція | `src/scripts/core/36-chats.js:901` |
| `fhAvatar` | функція | `src/scripts/core/36-chats.js:917` |
| `fhChipsHTML` | функція | `src/scripts/core/36-chats.js:922` |
| `fhTitleHome` | функція | `src/scripts/core/36-chats.js:931` |
| `fhRender` | функція | `src/scripts/core/36-chats.js:935` |
| `FH_NOTE` | обʼєкт | `src/scripts/core/36-chats.js:975` |
| `FH_FILT` | обʼєкт | `src/scripts/core/36-chats.js:976` |
| `fhFilt` | обʼєкт | `src/scripts/core/36-chats.js:977` |
| `fhFiltKey` | функція | `src/scripts/core/36-chats.js:978` |
| `fhKidsHTML` | функція | `src/scripts/core/36-chats.js:979` |
| `fhPillsHTML` | функція | `src/scripts/core/36-chats.js:990` |
| `fhBelowRender` | функція | `src/scripts/core/36-chats.js:998` |
| `FH_SPARK` | значення | `src/scripts/core/36-chats.js:1023` |
| `fhAi` | обʼєкт | `src/scripts/core/36-chats.js:1024` |
| `fhAiHTML` | функція | `src/scripts/core/36-chats.js:1025` |
| `fhAiBind` | функція | `src/scripts/core/36-chats.js:1039` |
| `fhAiRun` | функція | `src/scripts/core/36-chats.js:1047` |
| `fhAiMove` | функція | `src/scripts/core/36-chats.js:1079` |
| `fhFilterApply` | функція | `src/scripts/core/36-chats.js:1102` |
| `fhMeltRaf` | значення | `src/scripts/core/36-chats.js:1126` |
| `fhMelt` | функція | `src/scripts/core/36-chats.js:1127` |
| `fhMeltSoon` | функція | `src/scripts/core/36-chats.js:1139` |
| `fhT` | значення | `src/scripts/core/36-chats.js:1143` |
| `fhSoon` | функція | `src/scripts/core/36-chats.js:1144` |
| `fhFlash` | функція | `src/scripts/core/36-chats.js:1148` |
| `fhStatSheet` | функція | `src/scripts/core/36-chats.js:1152` |
| `fhCoverSheet` | функція | `src/scripts/core/36-chats.js:1189` |
| `fhAddSheet` | функція | `src/scripts/core/36-chats.js:1205` |
| `pgDiaAddSheet` | функція | `src/scripts/core/36-chats.js:1221` |
| `fhLookSheet` | функція | `src/scripts/core/36-chats.js:1233` |
| `fhView` | функція | `src/scripts/core/36-chats.js:1278` |
| `fhSetView` | функція | `src/scripts/core/36-chats.js:1279` |
| `fhFind` | функція | `src/scripts/core/36-chats.js:1287` |
| `fhCommit` | функція | `src/scripts/core/36-chats.js:1294` |
| `FH_TEXTY` | обʼєкт | `src/scripts/core/36-chats.js:1297` |
| `fhRich` | функція | `src/scripts/core/36-chats.js:1298` |
| `fhTblVal` | функція | `src/scripts/core/36-chats.js:1301` |
| `fhTblHTML` | функція | `src/scripts/core/36-chats.js:1308` |
| `fhPeek` | значення | `src/scripts/core/36-chats.js:1328` |
| `fhPeekOpen` | функція | `src/scripts/core/36-chats.js:1329` |
| `fhPeekEnd` | функція | `src/scripts/core/36-chats.js:1330` |
| `fhBubble` | функція | `src/scripts/core/36-chats.js:1335` |
| `fhChatHTML` | функція | `src/scripts/core/36-chats.js:1348` |
| `fhWallHTML` | функція | `src/scripts/core/36-chats.js:1358` |
| `fhWallSig` | значення | `src/scripts/core/36-chats.js:1364` |
| `fhApplyView` | функція | `src/scripts/core/36-chats.js:1365` |
| `fhMsgSheet` | функція | `src/scripts/core/36-chats.js:1399` |
| `fhCopy` | функція | `src/scripts/core/36-chats.js:1424` |
| `fhPickFolder` | функція | `src/scripts/core/36-chats.js:1426` |
| `FH_COPY_MAX` | значення | `src/scripts/core/36-chats.js:1439` |
| `window.__fhCopyToFolder` | функція | `src/scripts/core/36-chats.js:1441` |
| `fhTreeKeys` | функція | `src/scripts/core/36-chats.js:1446` |
| `fhArrLive` | функція | `src/scripts/core/36-chats.js:1459` |
| `fhMovePick` | функція | `src/scripts/core/36-chats.js:1460` |
| `fhMoveBlock` | функція | `src/scripts/core/36-chats.js:1466` |
| `window.__fhMoveToFolder` | функція | `src/scripts/core/36-chats.js:1493` |
| `window.__fhMoveToKey` | функція | `src/scripts/core/36-chats.js:1495` |
| `FH_IMG_OK` | значення | `src/scripts/core/36-chats.js:1502` |
| `fhIntDrag` | значення | `src/scripts/core/36-chats.js:1503` |
| `fhDropScr` | функція | `src/scripts/core/36-chats.js:1504` |
| `fhInField` | функція | `src/scripts/core/36-chats.js:1505` |
| `fhDropKinds` | функція | `src/scripts/core/36-chats.js:1506` |
| `fhShrinkP` | функція | `src/scripts/core/36-chats.js:1507` |
| `fhDropTake` | функція | `src/scripts/core/36-chats.js:1509` |
| `fhPickChat` | функція | `src/scripts/core/36-chats.js:1564` |
| `fhEdit` | функція | `src/scripts/core/36-chats.js:1573` |
| `pgHubData` | функція | `src/scripts/core/36-chats.js:1591` |
| `folderAddSheet` | функція | `src/scripts/core/36-chats.js:1600` |
| `pickChatForFolder` | функція | `src/scripts/core/36-chats.js:1615` |
| `chatsInit` | функція | `src/scripts/core/36-chats.js:1625` |

### `src/scripts/core/37-ai-privacy.js` — 20 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `AI_PRIV_KEY` | значення | `src/scripts/core/37-ai-privacy.js:21` |
| `AI_CONSENT_VER` | значення | `src/scripts/core/37-ai-privacy.js:22` |
| `AI_PRIV_SECTIONS` | масив | `src/scripts/core/37-ai-privacy.js:23` |
| `aiPrivMem` | значення | `src/scripts/core/37-ai-privacy.js:32` |
| `aiPrivNorm` | функція | `src/scripts/core/37-ai-privacy.js:33` |
| `aiPrivGet` | функція | `src/scripts/core/37-ai-privacy.js:38` |
| `aiPrivSet` | функція | `src/scripts/core/37-ai-privacy.js:44` |
| `aiPrivLoad` | функція | `src/scripts/core/37-ai-privacy.js:51` |
| `aiConsentOk` | функція | `src/scripts/core/37-ai-privacy.js:57` |
| `aiAllowed` | функція | `src/scripts/core/37-ai-privacy.js:61` |
| `aiSectionOff` | функція | `src/scripts/core/37-ai-privacy.js:62` |
| `aiSectionOffMsg` | функція | `src/scripts/core/37-ai-privacy.js:63` |
| `aiOffError` | функція | `src/scripts/core/37-ai-privacy.js:69` |
| `aiSectionError` | функція | `src/scripts/core/37-ai-privacy.js:76` |
| `aiQuietHint` | функція | `src/scripts/core/37-ai-privacy.js:85` |
| `aiPrivWhatHTML` | функція | `src/scripts/core/37-ai-privacy.js:97` |
| `aiConsentPending` | значення | `src/scripts/core/37-ai-privacy.js:117` |
| `aiConsentSheet` | функція | `src/scripts/core/37-ai-privacy.js:118` |
| `aiConsentGate` | функція | `src/scripts/core/37-ai-privacy.js:152` |
| `aiPrivacySheet` | функція | `src/scripts/core/37-ai-privacy.js:165` |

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

### `src/scripts/core/40-year-letter.js` — 30 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `YL_MON` | масив | `src/scripts/core/40-year-letter.js:10` |
| `YL_MON_G` | масив | `src/scripts/core/40-year-letter.js:11` |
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
| `ylForWorld` | функція | `src/scripts/core/40-year-letter.js:286` |

### `src/scripts/core/41-journal.js` — 73 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `JN_COLORS` | масив | `src/scripts/core/41-journal.js:14` |
| `JN_DOW` | масив | `src/scripts/core/41-journal.js:15` |
| `JN_DOW_ORDER` | масив | `src/scripts/core/41-journal.js:16` |
| `JN_MON` | масив | `src/scripts/core/41-journal.js:17` |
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
| `jnFreeHours` | функція | `src/scripts/core/41-journal.js:131` |
| `jnDayLevel` | функція | `src/scripts/core/41-journal.js:139` |
| `dayInMotion` | функція | `src/scripts/core/41-journal.js:148` |
| `jnStreak` | функція | `src/scripts/core/41-journal.js:153` |
| `jnWeek` | функція | `src/scripts/core/41-journal.js:159` |
| `jnMateOn` | функція | `src/scripts/core/41-journal.js:166` |
| `jnMateName` | функція | `src/scripts/core/41-journal.js:167` |
| `jnMateHTML` | функція | `src/scripts/core/41-journal.js:168` |
| `jnAvatar` | функція | `src/scripts/core/41-journal.js:174` |
| `jnName` | функція | `src/scripts/core/41-journal.js:180` |
| `jnSchedTxt` | функція | `src/scripts/core/41-journal.js:186` |
| `jnMissionCard` | функція | `src/scripts/core/41-journal.js:191` |
| `jnFocus` | значення | `src/scripts/core/41-journal.js:208` |
| `jnTab` | значення | `src/scripts/core/41-journal.js:211` |
| `jnMissionPhoto` | функція | `src/scripts/core/41-journal.js:214` |
| `jnMissionFocus` | функція | `src/scripts/core/41-journal.js:223` |
| `jnGoalById` | функція | `src/scripts/core/41-journal.js:227` |
| `jnBg` | функція | `src/scripts/core/41-journal.js:228` |
| `jnStory` | функція | `src/scripts/core/41-journal.js:232` |
| `jnTodayList` | функція | `src/scripts/core/41-journal.js:239` |
| `jnFocusCard` | функція | `src/scripts/core/41-journal.js:243` |
| `jnRender` | функція | `src/scripts/core/41-journal.js:256` |
| `jnTop` | функція | `src/scripts/core/41-journal.js:283` |
| `jnFloatRender` | функція | `src/scripts/core/41-journal.js:285` |
| `jnRenderOtherDay` | функція | `src/scripts/core/41-journal.js:300` |
| `jnRenderToday` | функція | `src/scripts/core/41-journal.js:308` |
| `jnToggleBlock` | функція | `src/scripts/core/41-journal.js:387` |
| `jnDone` | функція | `src/scripts/core/41-journal.js:400` |
| `jnUndoSheet` | функція | `src/scripts/core/41-journal.js:405` |
| `jnCelebrate` | функція | `src/scripts/core/41-journal.js:409` |
| `jnStoryView` | функція | `src/scripts/core/41-journal.js:435` |
| `jnEnergySheet` | функція | `src/scripts/core/41-journal.js:466` |
| `jnHeroSheet` | функція | `src/scripts/core/41-journal.js:475` |
| `jnOverlay` | функція | `src/scripts/core/41-journal.js:491` |
| `jnClearFuture` | функція | `src/scripts/core/41-journal.js:504` |
| `jnOtherTpls` | функція | `src/scripts/core/41-journal.js:512` |
| `jnTplDows` | функція | `src/scripts/core/41-journal.js:515` |
| `jnSyncRecur` | функція | `src/scripts/core/41-journal.js:522` |
| `jnEditor` | функція | `src/scripts/core/41-journal.js:544` |
| `jnStart` | функція | `src/scripts/core/41-journal.js:687` |
| `jnSettings` | функція | `src/scripts/core/41-journal.js:769` |
| `jnDaySheet` | функція | `src/scripts/core/41-journal.js:782` |
| `jnAskReview` | функція | `src/scripts/core/41-journal.js:818` |
| `goJournal` | функція | `src/scripts/core/41-journal.js:832` |

### `src/scripts/core/42-day.js` — 41 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `DY_DOW` | масив | `src/scripts/core/42-day.js:8` |
| `DY_MIN_GAP` | значення | `src/scripts/core/42-day.js:9` |
| `dyGoal` | функція | `src/scripts/core/42-day.js:11` |
| `dyColor` | функція | `src/scripts/core/42-day.js:13` |
| `dyAddDays` | функція | `src/scripts/core/42-day.js:14` |
| `dyCursorStart` | функція | `src/scripts/core/42-day.js:16` |
| `dyDayEnd` | функція | `src/scripts/core/42-day.js:22` |
| `dyWeekHTML` | функція | `src/scripts/core/42-day.js:24` |
| `dyRow` | функція | `src/scripts/core/42-day.js:38` |
| `DY_HP` | значення | `src/scripts/core/42-day.js:52` |
| `dyRange` | функція | `src/scripts/core/42-day.js:53` |
| `dyLanes` | функція | `src/scripts/core/42-day.js:59` |
| `dyRibbonHTML` | функція | `src/scripts/core/42-day.js:70` |
| `dyGridScroll` | функція | `src/scripts/core/42-day.js:90` |
| `dyDayTitle` | функція | `src/scripts/core/42-day.js:92` |
| `dyDayHTML` | функція | `src/scripts/core/42-day.js:96` |
| `dyBind` | функція | `src/scripts/core/42-day.js:107` |
| `dyNewId` | функція | `src/scripts/core/42-day.js:121` |
| `dyDropReminder` | функція | `src/scripts/core/42-day.js:122` |
| `dyRemove` | функція | `src/scripts/core/42-day.js:125` |
| `dyComplete` | функція | `src/scripts/core/42-day.js:137` |
| `dyMoveTo` | функція | `src/scripts/core/42-day.js:146` |
| `dyDayPicker` | функція | `src/scripts/core/42-day.js:160` |
| `dyPickDay` | функція | `src/scripts/core/42-day.js:169` |
| `dyMenu` | функція | `src/scripts/core/42-day.js:172` |
| `dyFreeSlot` | функція | `src/scripts/core/42-day.js:190` |
| `dyFromMissions` | функція | `src/scripts/core/42-day.js:197` |
| `dyWk` | обʼєкт | `src/scripts/core/42-day.js:228` |
| `dyMonday` | функція | `src/scripts/core/42-day.js:229` |
| `dyHrs` | функція | `src/scripts/core/42-day.js:230` |
| `dyNum` | функція | `src/scripts/core/42-day.js:231` |
| `dyWeekRange` | функція | `src/scripts/core/42-day.js:232` |
| `dyWeekHTMLFull` | функція | `src/scripts/core/42-day.js:236` |
| `dyWeekGridHTML` | функція | `src/scripts/core/42-day.js:277` |
| `dyWeekFind` | функція | `src/scripts/core/42-day.js:291` |
| `dyWeekGridBind` | функція | `src/scripts/core/42-day.js:295` |
| `dyWeekBind` | функція | `src/scripts/core/42-day.js:307` |
| `dyWeekTasks` | функція | `src/scripts/core/42-day.js:326` |
| `dyWeekTasksHTML` | функція | `src/scripts/core/42-day.js:327` |
| `dyTaskToDay` | функція | `src/scripts/core/42-day.js:335` |
| `dyWeekTasksBind` | функція | `src/scripts/core/42-day.js:344` |

### `src/scripts/core/43-month.js` — 42 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `moState` | обʼєкт | `src/scripts/core/43-month.js:7` |
| `MO_NAMES` | масив | `src/scripts/core/43-month.js:8` |
| `MO_SHORT` | масив | `src/scripts/core/43-month.js:9` |
| `MO_Q` | масив | `src/scripts/core/43-month.js:10` |
| `moYm` | функція | `src/scripts/core/43-month.js:12` |
| `moShift` | функція | `src/scripts/core/43-month.js:13` |
| `moDim` | функція | `src/scripts/core/43-month.js:14` |
| `moQ` | функція | `src/scripts/core/43-month.js:15` |
| `moTitle` | функція | `src/scripts/core/43-month.js:16` |
| `moMoney` | функція | `src/scripts/core/43-month.js:17` |
| `moPassed` | функція | `src/scripts/core/43-month.js:19` |
| `moLate` | функція | `src/scripts/core/43-month.js:20` |
| `moLateDays` | функція | `src/scripts/core/43-month.js:22` |
| `moMissions` | функція | `src/scripts/core/43-month.js:24` |
| `moQuarters` | функція | `src/scripts/core/43-month.js:27` |
| `moCard` | функція | `src/scripts/core/43-month.js:31` |
| `moMoneyHTML` | функція | `src/scripts/core/43-month.js:44` |
| `MO_CAT_COLORS` | масив | `src/scripts/core/43-month.js:63` |
| `moCatsHTML` | функція | `src/scripts/core/43-month.js:64` |
| `moCalHTML` | функція | `src/scripts/core/43-month.js:75` |
| `moMonthHTML` | функція | `src/scripts/core/43-month.js:88` |
| `moBind` | функція | `src/scripts/core/43-month.js:100` |
| `moMoneySheet` | функція | `src/scripts/core/43-month.js:109` |
| `moMissionPage` | функція | `src/scripts/core/43-month.js:127` |
| `moPathTab` | функція | `src/scripts/core/43-month.js:156` |
| `moOwnFolder` | функція | `src/scripts/core/43-month.js:185` |
| `moBoard` | функція | `src/scripts/core/43-month.js:186` |
| `moTracker` | функція | `src/scripts/core/43-month.js:188` |
| `moNotes` | функція | `src/scripts/core/43-month.js:189` |
| `moVision` | функція | `src/scripts/core/43-month.js:190` |
| `moMarked` | функція | `src/scripts/core/43-month.js:191` |
| `MO_DAYS_N` | масив | `src/scripts/core/43-month.js:195` |
| `moRest` | функція | `src/scripts/core/43-month.js:196` |
| `moIsRest` | функція | `src/scripts/core/43-month.js:197` |
| `moRhythm` | функція | `src/scripts/core/43-month.js:202` |
| `moStreak` | функція | `src/scripts/core/43-month.js:209` |
| `moToggleMark` | функція | `src/scripts/core/43-month.js:219` |
| `moAddTracker` | функція | `src/scripts/core/43-month.js:227` |
| `moFolderTab` | функція | `src/scripts/core/43-month.js:232` |
| `moChatsTab` | функція | `src/scripts/core/43-month.js:252` |
| `moTextSheet` | функція | `src/scripts/core/43-month.js:260` |
| `moBindMission` | функція | `src/scripts/core/43-month.js:268` |

### `src/scripts/core/44-prizes.js` — 24 сутностей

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
| `pzPillHTML` | функція | `src/scripts/core/44-prizes.js:35` |
| `pzStripHTML` | функція | `src/scripts/core/44-prizes.js:36` |
| `pzBind` | функція | `src/scripts/core/44-prizes.js:47` |
| `pzMonthSaved` | функція | `src/scripts/core/44-prizes.js:53` |
| `pzScreen` | функція | `src/scripts/core/44-prizes.js:58` |
| `pzNewPrize` | функція | `src/scripts/core/44-prizes.js:84` |
| `pzJarSheet` | функція | `src/scripts/core/44-prizes.js:91` |
| `pzAmountSheet` | функція | `src/scripts/core/44-prizes.js:99` |
| `pzDeposit` | функція | `src/scripts/core/44-prizes.js:122` |
| `pzWithdraw` | функція | `src/scripts/core/44-prizes.js:136` |
| `pzCelebrate` | функція | `src/scripts/core/44-prizes.js:152` |

### `src/scripts/core/45-year.js` — 21 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `yrState` | обʼєкт | `src/scripts/core/45-year.js:7` |
| `YR_MX_KEY` | значення | `src/scripts/core/45-year.js:8` |
| `yrMxOpen` | функція | `src/scripts/core/45-year.js:9` |
| `yrSetMxOpen` | функція | `src/scripts/core/45-year.js:10` |
| `yrYear` | функція | `src/scripts/core/45-year.js:11` |
| `yrCurQ` | функція | `src/scripts/core/45-year.js:12` |
| `yrWide` | функція | `src/scripts/core/45-year.js:13` |
| `yrMissions` | функція | `src/scripts/core/45-year.js:14` |
| `yrLv` | функція | `src/scripts/core/45-year.js:22` |
| `yrChip` | функція | `src/scripts/core/45-year.js:23` |
| `yrPrize` | функція | `src/scripts/core/45-year.js:27` |
| `yrKpi` | функція | `src/scripts/core/45-year.js:32` |
| `yrHead` | функція | `src/scripts/core/45-year.js:38` |
| `yrTableHTML` | функція | `src/scripts/core/45-year.js:46` |
| `yrPhoneHTML` | функція | `src/scripts/core/45-year.js:61` |
| `yrHTML` | функція | `src/scripts/core/45-year.js:85` |
| `yrFind` | функція | `src/scripts/core/45-year.js:88` |
| `yrMove` | функція | `src/scripts/core/45-year.js:89` |
| `yrLvMenu` | функція | `src/scripts/core/45-year.js:97` |
| `yrAddLevel` | функція | `src/scripts/core/45-year.js:104` |
| `yrBind` | функція | `src/scripts/core/45-year.js:115` |

### `src/scripts/core/46-wallet.js` — 110 сутностей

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
| `wlT` | функція | `src/scripts/core/46-wallet.js:224` |
| `wlMode` | функція | `src/scripts/core/46-wallet.js:225` |
| `window.wlMode` | значення | `src/scripts/core/46-wallet.js:226` |
| `wlModeSeg` | функція | `src/scripts/core/46-wallet.js:228` |
| `wlBookPick` | функція | `src/scripts/core/46-wallet.js:235` |
| `wlChipsHTML` | функція | `src/scripts/core/46-wallet.js:243` |
| `wlPlusMenu` | функція | `src/scripts/core/46-wallet.js:251` |
| `wlQuickHTML` | функція | `src/scripts/core/46-wallet.js:261` |
| `wlSettings` | функція | `src/scripts/core/46-wallet.js:273` |
| `wlExportCsv` | функція | `src/scripts/core/46-wallet.js:326` |
| `wlCanSpend` | функція | `src/scripts/core/46-wallet.js:342` |
| `wlExpectHTML` | функція | `src/scripts/core/46-wallet.js:371` |
| `wlCanTitle` | функція | `src/scripts/core/46-wallet.js:377` |
| `wlCanHow` | функція | `src/scripts/core/46-wallet.js:379` |
| `wlSimpleHTML` | функція | `src/scripts/core/46-wallet.js:382` |
| `wlSimpleBind` | функція | `src/scripts/core/46-wallet.js:411` |
| `wlMentorDigest` | функція | `src/scripts/core/46-wallet.js:442` |
| `window.wlMentorDigest` | значення | `src/scripts/core/46-wallet.js:468` |
| `WL_INS_KEY` | значення | `src/scripts/core/46-wallet.js:469` |
| `wlInsBusy` | значення | `src/scripts/core/46-wallet.js:470` |
| `wlOwner` | функція | `src/scripts/core/46-wallet.js:471` |
| `wlInsGet` | функція | `src/scripts/core/46-wallet.js:472` |
| `WL_INS_TOOL` | обʼєкт | `src/scripts/core/46-wallet.js:479` |
| `WL_INS_MODEL` | значення | `src/scripts/core/46-wallet.js:484` |
| `wlInsRun` | функція | `src/scripts/core/46-wallet.js:486` |
| `wlMentorHTML` | функція | `src/scripts/core/46-wallet.js:513` |
| `wlMentorBind` | функція | `src/scripts/core/46-wallet.js:533` |
| `wlBind` | функція | `src/scripts/core/46-wallet.js:545` |
| `WL_SRC` | обʼєкт | `src/scripts/core/46-wallet.js:580` |
| `wlSrc` | функція | `src/scripts/core/46-wallet.js:581` |
| `wlFolderName` | функція | `src/scripts/core/46-wallet.js:582` |
| `wlOpSheet` | функція | `src/scripts/core/46-wallet.js:584` |
| `wlCommit` | функція | `src/scripts/core/46-wallet.js:644` |
| `wlEnvEmptyOffer` | функція | `src/scripts/core/46-wallet.js:683` |
| `wlOpMenu` | функція | `src/scripts/core/46-wallet.js:707` |
| `wlOpEdit` | функція | `src/scripts/core/46-wallet.js:741` |
| `wlLinkedNote` | функція | `src/scripts/core/46-wallet.js:763` |
| `wlMissionSheet` | функція | `src/scripts/core/46-wallet.js:771` |
| `wlQuestCheck` | функція | `src/scripts/core/46-wallet.js:784` |
| `wlCurList` | функція | `src/scripts/core/46-wallet.js:806` |
| `wlCurSave` | функція | `src/scripts/core/46-wallet.js:811` |
| `wlPrefs` | функція | `src/scripts/core/46-wallet.js:816` |
| `wlPrefSave` | функція | `src/scripts/core/46-wallet.js:834` |
| `window.__wlPrefsApplyRemote` | функція | `src/scripts/core/46-wallet.js:838` |
| `wlRemindDue` | функція | `src/scripts/core/46-wallet.js:859` |
| `wlRemindHTML` | функція | `src/scripts/core/46-wallet.js:867` |
| `wlRemindQuiet` | функція | `src/scripts/core/46-wallet.js:871` |
| `wlRemTimer` | значення | `src/scripts/core/46-wallet.js:876` |
| `wlRemindArm` | функція | `src/scripts/core/46-wallet.js:877` |
| `wlRemindFire` | функція | `src/scripts/core/46-wallet.js:884` |
| `wlDefAcc` | функція | `src/scripts/core/46-wallet.js:895` |
| `wlPayWin` | функція | `src/scripts/core/46-wallet.js:897` |
| `wlPayWinTo` | функція | `src/scripts/core/46-wallet.js:903` |
| `curBalance` | функція | `src/scripts/core/46-wallet.js:913` |
| `wlTotalApprox` | функція | `src/scripts/core/46-wallet.js:915` |
| `bookTrusted` | функція | `src/scripts/core/46-wallet.js:919` |
| `wlBookDetailHTML` | функція | `src/scripts/core/46-wallet.js:920` |
| `wlBookAdd` | функція | `src/scripts/core/46-wallet.js:930` |
| `wlBookSheet` | функція | `src/scripts/core/46-wallet.js:943` |
| `wlAccAdd` | функція | `src/scripts/core/46-wallet.js:957` |
| `wlAccSheet` | функція | `src/scripts/core/46-wallet.js:972` |
| `wlGoalPace` | функція | `src/scripts/core/46-wallet.js:1029` |
| `wlXferSheet` | функція | `src/scripts/core/46-wallet.js:1033` |
| `wlCurAdd` | функція | `src/scripts/core/46-wallet.js:1054` |
| `wlCurSheet` | функція | `src/scripts/core/46-wallet.js:1065` |
| `wlExchange` | функція | `src/scripts/core/46-wallet.js:1085` |
| `WL_ENV_TPL` | масив | `src/scripts/core/46-wallet.js:1131` |
| `WL_ENV_COLORS` | масив | `src/scripts/core/46-wallet.js:1139` |
| `wlSpendEnvs` | функція | `src/scripts/core/46-wallet.js:1141` |
| `wlEnvPick` | функція | `src/scripts/core/46-wallet.js:1143` |
| `wlEnvStarter` | функція | `src/scripts/core/46-wallet.js:1144` |
| `wlHistKind` | значення | `src/scripts/core/46-wallet.js:1190` |
| `wlHistory` | функція | `src/scripts/core/46-wallet.js:1192` |
| `wlStartCur` | функція | `src/scripts/core/46-wallet.js:1216` |
| `wlStartEdit` | функція | `src/scripts/core/46-wallet.js:1218` |
| `wlStartAsk` | функція | `src/scripts/core/46-wallet.js:1228` |
| `wlReconcile` | функція | `src/scripts/core/46-wallet.js:1240` |
| `wlReconcileRun` | функція | `src/scripts/core/46-wallet.js:1248` |
| `wlStartSheet` | функція | `src/scripts/core/46-wallet.js:1254` |

### `src/scripts/core/47-rules.js` — 31 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `RL` | масив | `src/scripts/core/47-rules.js:8` |
| `rlDef` | функція | `src/scripts/core/47-rules.js:17` |
| `rlCfg` | функція | `src/scripts/core/47-rules.js:18` |
| `rlOn` | функція | `src/scripts/core/47-rules.js:20` |
| `rlN` | функція | `src/scripts/core/47-rules.js:21` |
| `rlUnit` | функція | `src/scripts/core/47-rules.js:22` |
| `rlFlow` | функція | `src/scripts/core/47-rules.js:23` |
| `rlMark` | функція | `src/scripts/core/47-rules.js:25` |
| `rlDiscipline` | функція | `src/scripts/core/47-rules.js:32` |
| `rlOffer` | функція | `src/scripts/core/47-rules.js:38` |
| `rlOnBlockDone` | функція | `src/scripts/core/47-rules.js:51` |
| `rlOnOp` | функція | `src/scripts/core/47-rules.js:88` |
| `rlSalarySheet` | функція | `src/scripts/core/47-rules.js:114` |
| `rlEasyCand` | функція | `src/scripts/core/47-rules.js:147` |
| `rlJournalHTML` | функція | `src/scripts/core/47-rules.js:165` |
| `rlJournalBind` | функція | `src/scripts/core/47-rules.js:175` |
| `rlBook` | функція | `src/scripts/core/47-rules.js:192` |
| `rlSalaryTpl` | функція | `src/scripts/core/47-rules.js:224` |
| `rlPlan` | функція | `src/scripts/core/47-rules.js:248` |
| `rlRowCur` | функція | `src/scripts/core/47-rules.js:257` |
| `rlPlanFact` | функція | `src/scripts/core/47-rules.js:258` |
| `rlPrevYm` | функція | `src/scripts/core/47-rules.js:263` |
| `rlRecurring` | функція | `src/scripts/core/47-rules.js:266` |
| `rlForecast` | функція | `src/scripts/core/47-rules.js:267` |
| `RL_SAL_RE` | значення | `src/scripts/core/47-rules.js:278` |
| `rlPlanBindIncome` | функція | `src/scripts/core/47-rules.js:279` |
| `rlPlanOpen` | функція | `src/scripts/core/47-rules.js:287` |
| `rlPlanHTML` | функція | `src/scripts/core/47-rules.js:292` |
| `rlPlanBind` | функція | `src/scripts/core/47-rules.js:312` |
| `rlPlanEdit` | функція | `src/scripts/core/47-rules.js:321` |
| `rlPlanRowMenu` | функція | `src/scripts/core/47-rules.js:342` |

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

### `src/scripts/core/48-widgets.js` — 115 сутностей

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
| `tmCfg` | функція | `src/scripts/core/48-widgets.js:996` |
| `WG_OLD` | обʼєкт | `src/scripts/core/48-widgets.js:1002` |
| `wgOldScan` | функція | `src/scripts/core/48-widgets.js:1003` |
| `wgOldCleanup` | функція | `src/scripts/core/48-widgets.js:1010` |

### `src/scripts/core/49-calendar.js` — 39 сутностей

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
| `calAllDayHTML` | функція | `src/scripts/core/49-calendar.js:225` |
| `calNoteCardHTML` | функція | `src/scripts/core/49-calendar.js:232` |
| `calBindDay` | функція | `src/scripts/core/49-calendar.js:237` |
| `wgoAll` | функція | `src/scripts/core/49-calendar.js:248` |
| `wgoList` | функція | `src/scripts/core/49-calendar.js:249` |
| `wgoN` | функція | `src/scripts/core/49-calendar.js:250` |
| `wgoMan` | функція | `src/scripts/core/49-calendar.js:251` |
| `wgoAuto` | функція | `src/scripts/core/49-calendar.js:252` |
| `wgoHTML` | функція | `src/scripts/core/49-calendar.js:257` |
| `wgoSave` | функція | `src/scripts/core/49-calendar.js:267` |
| `wgoBind` | функція | `src/scripts/core/49-calendar.js:270` |
| `wgoSheet` | функція | `src/scripts/core/49-calendar.js:290` |
| `plIcsText` | функція | `src/scripts/core/49-calendar.js:316` |
| `plIcsOpen` | функція | `src/scripts/core/49-calendar.js:330` |
| `window.plIcsText` | значення | `src/scripts/core/49-calendar.js:339` |

### `src/scripts/core/49-finlit.js` — 18 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `flCushionEnv` | функція | `src/scripts/core/49-finlit.js:19` |
| `flMonthAgg` | функція | `src/scripts/core/49-finlit.js:20` |
| `flPrevYm` | функція | `src/scripts/core/49-finlit.js:21` |
| `flSavedIn` | функція | `src/scripts/core/49-finlit.js:23` |
| `flAvgSpend` | функція | `src/scripts/core/49-finlit.js:27` |
| `flOnIncome` | функція | `src/scripts/core/49-finlit.js:30` |
| `flBigSum` | функція | `src/scripts/core/49-finlit.js:53` |
| `flH24` | функція | `src/scripts/core/49-finlit.js:68` |
| `flReviewHTML` | функція | `src/scripts/core/49-finlit.js:86` |
| `flReviewBind` | функція | `src/scripts/core/49-finlit.js:98` |
| `FL_NEEDS` | значення | `src/scripts/core/49-finlit.js:103` |
| `FL_SAVE` | значення | `src/scripts/core/49-finlit.js:104` |
| `fl503020` | функція | `src/scripts/core/49-finlit.js:105` |
| `flApply503020` | функція | `src/scripts/core/49-finlit.js:114` |
| `FL_LESSONS` | масив | `src/scripts/core/49-finlit.js:120` |
| `flCushionHTML` | функція | `src/scripts/core/49-finlit.js:128` |
| `flSchoolHTML` | функція | `src/scripts/core/49-finlit.js:136` |
| `flSchoolBind` | функція | `src/scripts/core/49-finlit.js:141` |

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
| `IN_T` | обʼєкт | `src/scripts/core/54-intro.js:22` |
| `inT` | функція | `src/scripts/core/54-intro.js:54` |
| `inPh` | функція | `src/scripts/core/54-intro.js:55` |
| `inTime` | масив | `src/scripts/core/54-intro.js:56` |
| `inSlides` | функція | `src/scripts/core/54-intro.js:57` |
| `inOpen` | функція | `src/scripts/core/54-intro.js:86` |
| `introRefresh` | функція | `src/scripts/core/54-intro.js:121` |
| `window.introOpen` | функція | `src/scripts/core/54-intro.js:130` |

### `src/scripts/core/54-links.js` — 31 сутностей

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
| `lkRows` | функція | `src/scripts/core/54-links.js:21` |
| `lkHTML` | функція | `src/scripts/core/54-links.js:39` |
| `lkRefresh` | функція | `src/scripts/core/54-links.js:48` |
| `lkOpen` | функція | `src/scripts/core/54-links.js:53` |
| `lkPickMission` | функція | `src/scripts/core/54-links.js:63` |
| `lkToggle` | функція | `src/scripts/core/54-links.js:78` |
| `lkBind` | функція | `src/scripts/core/54-links.js:94` |
| `lkSheet` | функція | `src/scripts/core/54-links.js:99` |
| `lkAsideSync` | функція | `src/scripts/core/54-links.js:109` |
| `lkPanelHTML` | функція | `src/scripts/core/54-links.js:136` |
| `lkView` | обʼєкт | `src/scripts/core/54-links.js:168` |
| `lkFeedItems` | функція | `src/scripts/core/54-links.js:169` |
| `txtPlain` | функція | `src/scripts/core/54-links.js:187` |
| `lkFeedHTML` | функція | `src/scripts/core/54-links.js:188` |
| `lkViewApply` | функція | `src/scripts/core/54-links.js:197` |
| `dsbOpen` | значення | `src/scripts/core/54-links.js:211` |
| `dsbTreeHidden` | значення | `src/scripts/core/54-links.js:213` |
| `dsbTreeHTML` | функція | `src/scripts/core/54-links.js:214` |
| `dsbTreeSync` | функція | `src/scripts/core/54-links.js:232` |
| `dsbDragKey` | значення | `src/scripts/core/54-links.js:260` |
| `dsbCanDrop` | функція | `src/scripts/core/54-links.js:261` |
| `dsbMove` | функція | `src/scripts/core/54-links.js:268` |
| `dsbDragBind` | функція | `src/scripts/core/54-links.js:274` |

### `src/scripts/core/55-focus.js` — 43 сутностей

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
| `fcBadge` | функція | `src/scripts/core/55-focus.js:197` |
| `fcMate` | функція | `src/scripts/core/55-focus.js:208` |
| `fcFeedHTML` | функція | `src/scripts/core/55-focus.js:213` |
| `fcCapHTML` | функція | `src/scripts/core/55-focus.js:225` |
| `fcGameHTML` | функція | `src/scripts/core/55-focus.js:232` |
| `fcSaveThought` | функція | `src/scripts/core/55-focus.js:236` |
| `fcDurHTML` | функція | `src/scripts/core/55-focus.js:250` |
| `fcBodyHTML` | функція | `src/scripts/core/55-focus.js:253` |
| `fcRender` | функція | `src/scripts/core/55-focus.js:294` |
| `fcFeedAct` | функція | `src/scripts/core/55-focus.js:333` |
| `fcClose` | функція | `src/scripts/core/55-focus.js:357` |
| `fcKey` | функція | `src/scripts/core/55-focus.js:363` |
| `openFocus` | функція | `src/scripts/core/55-focus.js:372` |
| `window.openFocus` | значення | `src/scripts/core/55-focus.js:390` |

### `src/scripts/core/56-run.js` — 50 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `rnLang` | функція | `src/scripts/core/56-run.js:17` |
| `RN_T` | обʼєкт | `src/scripts/core/56-run.js:18` |
| `rnT` | функція | `src/scripts/core/56-run.js:60` |
| `RN_MON_G` | масив | `src/scripts/core/56-run.js:61` |
| `RN_MAX_DAYS` | значення | `src/scripts/core/56-run.js:62` |
| `rnDraft` | значення | `src/scripts/core/56-run.js:63` |
| `rnReady` | функція | `src/scripts/core/56-run.js:66` |
| `rnOkDs` | функція | `src/scripts/core/56-run.js:69` |
| `rnD` | функція | `src/scripts/core/56-run.js:70` |
| `rnDiff` | функція | `src/scripts/core/56-run.js:71` |
| `rnAdd` | функція | `src/scripts/core/56-run.js:72` |
| `rnDateTxt` | функція | `src/scripts/core/56-run.js:73` |
| `rnDaysWord` | функція | `src/scripts/core/56-run.js:78` |
| `rnNum` | функція | `src/scripts/core/56-run.js:79` |
| `rnParse` | функція | `src/scripts/core/56-run.js:80` |
| `rnId` | функція | `src/scripts/core/56-run.js:81` |
| `rnGoalNorm` | функція | `src/scripts/core/56-run.js:84` |
| `rnCur` | функція | `src/scripts/core/56-run.js:90` |
| `rnGoals` | функція | `src/scripts/core/56-run.js:95` |
| `rnEnd` | функція | `src/scripts/core/56-run.js:96` |
| `rnOver` | функція | `src/scripts/core/56-run.js:97` |
| `rnVal` | функція | `src/scripts/core/56-run.js:98` |
| `rnPct` | функція | `src/scripts/core/56-run.js:99` |
| `rnMoving` | функція | `src/scripts/core/56-run.js:100` |
| `rnHit` | функція | `src/scripts/core/56-run.js:101` |
| `rnTime` | функція | `src/scripts/core/56-run.js:102` |
| `rnLvDone` | функція | `src/scripts/core/56-run.js:107` |
| `rnXP` | функція | `src/scripts/core/56-run.js:108` |
| `rnStats` | функція | `src/scripts/core/56-run.js:111` |
| `window.runTarget` | функція | `src/scripts/core/56-run.js:135` |
| `window.runFinishedAny` | функція | `src/scripts/core/56-run.js:137` |
| `runStripHTML` | функція | `src/scripts/core/56-run.js:145` |
| `runBind` | функція | `src/scripts/core/56-run.js:157` |
| `rnHead` | функція | `src/scripts/core/56-run.js:160` |
| `rnStatsHTML` | функція | `src/scripts/core/56-run.js:161` |
| `rnGoalHTML` | функція | `src/scripts/core/56-run.js:173` |
| `rnCardHTML` | функція | `src/scripts/core/56-run.js:182` |
| `rnFinHTML` | функція | `src/scripts/core/56-run.js:193` |
| `rnPresetEnd` | функція | `src/scripts/core/56-run.js:205` |
| `rnStartHTML` | функція | `src/scripts/core/56-run.js:212` |
| `rnReadDraft` | функція | `src/scripts/core/56-run.js:237` |
| `rnStartBind` | функція | `src/scripts/core/56-run.js:245` |
| `rnLogSheet` | функція | `src/scripts/core/56-run.js:270` |
| `rnLive` | функція | `src/scripts/core/56-run.js:301` |
| `rnArchive` | функція | `src/scripts/core/56-run.js:305` |
| `rnConfirm` | функція | `src/scripts/core/56-run.js:311` |
| `rnCardBind` | функція | `src/scripts/core/56-run.js:317` |
| `rnAfter` | функція | `src/scripts/core/56-run.js:335` |
| `runOpen` | функція | `src/scripts/core/56-run.js:337` |
| `window.runOpen` | значення | `src/scripts/core/56-run.js:347` |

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
| `prefFind` | функція | `src/scripts/core/57-core.js:161` |
| `prefRead` | функція | `src/scripts/core/57-core.js:163` |

### `src/scripts/core/57-my-plan.js` — 50 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `mrDetail` | значення | `src/scripts/core/57-my-plan.js:11` |
| `MR_QN` | масив | `src/scripts/core/57-my-plan.js:12` |
| `mrQuarters` | функція | `src/scripts/core/57-my-plan.js:15` |
| `mrActive` | функція | `src/scripts/core/57-my-plan.js:20` |
| `mrLvIn` | функція | `src/scripts/core/57-my-plan.js:24` |
| `mrEn` | функція | `src/scripts/core/57-my-plan.js:26` |
| `mrT` | функція | `src/scripts/core/57-my-plan.js:27` |
| `mrFar` | функція | `src/scripts/core/57-my-plan.js:29` |
| `mrDate` | функція | `src/scripts/core/57-my-plan.js:31` |
| `mrMonth` | функція | `src/scripts/core/57-my-plan.js:38` |
| `mrFinish` | функція | `src/scripts/core/57-my-plan.js:45` |
| `mrUntil` | функція | `src/scripts/core/57-my-plan.js:50` |
| `mrFirst` | функція | `src/scripts/core/57-my-plan.js:51` |
| `mrPointB` | функція | `src/scripts/core/57-my-plan.js:55` |
| `mrTile` | функція | `src/scripts/core/57-my-plan.js:66` |
| `mrCalendar` | функція | `src/scripts/core/57-my-plan.js:77` |
| `mrHTML` | функція | `src/scripts/core/57-my-plan.js:86` |
| `mrSub` | функція | `src/scripts/core/57-my-plan.js:101` |
| `mrOpen` | функція | `src/scripts/core/57-my-plan.js:102` |
| `mrBind` | функція | `src/scripts/core/57-my-plan.js:104` |
| `mrDayCard` | функція | `src/scripts/core/57-my-plan.js:117` |
| `mrDayBind` | функція | `src/scripts/core/57-my-plan.js:130` |
| `mrMoneySum` | функція | `src/scripts/core/57-my-plan.js:145` |
| `mrEnv` | функція | `src/scripts/core/57-my-plan.js:147` |
| `mrSaved` | функція | `src/scripts/core/57-my-plan.js:151` |
| `mrK` | функція | `src/scripts/core/57-my-plan.js:152` |
| `mrDueOk` | функція | `src/scripts/core/57-my-plan.js:153` |
| `mrDueDs` | функція | `src/scripts/core/57-my-plan.js:155` |
| `mrDaysLeft` | функція | `src/scripts/core/57-my-plan.js:160` |
| `mrPerMonth` | функція | `src/scripts/core/57-my-plan.js:162` |
| `mrWishesOf` | функція | `src/scripts/core/57-my-plan.js:167` |
| `mrUnlinkWishes` | функція | `src/scripts/core/57-my-plan.js:169` |
| `mrWishImg` | функція | `src/scripts/core/57-my-plan.js:174` |
| `mrGoalHTML` | функція | `src/scripts/core/57-my-plan.js:176` |
| `mrPickFolder` | функція | `src/scripts/core/57-my-plan.js:221` |
| `mrGoalPage` | функція | `src/scripts/core/57-my-plan.js:229` |
| `mrWhySheet` | функція | `src/scripts/core/57-my-plan.js:265` |
| `mrDueSheet` | функція | `src/scripts/core/57-my-plan.js:279` |
| `mrSumSheet` | функція | `src/scripts/core/57-my-plan.js:288` |
| `mrMoveSheet` | функція | `src/scripts/core/57-my-plan.js:309` |
| `mrDeposit` | функція | `src/scripts/core/57-my-plan.js:334` |
| `mrAddStep` | функція | `src/scripts/core/57-my-plan.js:348` |
| `mrAddPhoto` | функція | `src/scripts/core/57-my-plan.js:363` |
| `mrLinkWish` | функція | `src/scripts/core/57-my-plan.js:388` |
| `mrNewGoal` | функція | `src/scripts/core/57-my-plan.js:405` |
| `mrMoneyHTML` | функція | `src/scripts/core/57-my-plan.js:450` |
| `mrRules` | функція | `src/scripts/core/57-my-plan.js:466` |
| `mrRulesHTML` | функція | `src/scripts/core/57-my-plan.js:467` |
| `mrRuleEdit` | функція | `src/scripts/core/57-my-plan.js:473` |
| `mrRuleMenu` | функція | `src/scripts/core/57-my-plan.js:485` |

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

### `src/scripts/core/60-core-actions.js` — 69 сутностей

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
| `caHasMain` | функція | `src/scripts/core/60-core-actions.js:276` |
| `BA_MAX` | значення | `src/scripts/core/60-core-actions.js:433` |
| `BA_TEXT` | обʼєкт | `src/scripts/core/60-core-actions.js:436` |
| `baWboard` | функція | `src/scripts/core/60-core-actions.js:437` |
| `baHasSubs` | функція | `src/scripts/core/60-core-actions.js:438` |
| `baFresh` | функція | `src/scripts/core/60-core-actions.js:439` |
| `BA_FIELDS` | обʼєкт | `src/scripts/core/60-core-actions.js:449` |
| `BA_TY` | масив | `src/scripts/core/60-core-actions.js:451` |
| `BA_URL` | значення | `src/scripts/core/60-core-actions.js:452` |
| `baExtra` | функція | `src/scripts/core/60-core-actions.js:453` |
| `baApply` | функція | `src/scripts/core/60-core-actions.js:490` |
| `CE_TXT` | обʼєкт | `src/scripts/core/60-core-actions.js:588` |
| `ceOwn` | функція | `src/scripts/core/60-core-actions.js:589` |
| `ceFolder` | функція | `src/scripts/core/60-core-actions.js:590` |
| `ceFName` | функція | `src/scripts/core/60-core-actions.js:591` |
| `ceFind` | функція | `src/scripts/core/60-core-actions.js:593` |
| `ceArr` | функція | `src/scripts/core/60-core-actions.js:607` |
| `ceLabel` | функція | `src/scripts/core/60-core-actions.js:611` |
| `ceReady` | функція | `src/scripts/core/60-core-actions.js:613` |
| `ceSave` | функція | `src/scripts/core/60-core-actions.js:614` |
| `TB_STATUS` | масив | `src/scripts/core/60-core-actions.js:699` |
| `ceCell` | функція | `src/scripts/core/60-core-actions.js:703` |
| `ceTable` | функція | `src/scripts/core/60-core-actions.js:715` |
| `TB_TYS` | масив | `src/scripts/core/60-core-actions.js:793` |
| `ceKids` | функція | `src/scripts/core/60-core-actions.js:891` |
| `ceUnder` | функція | `src/scripts/core/60-core-actions.js:892` |
| `caL` | функція | `src/scripts/core/60-core-actions.js:936` |
| `caPos` | функція | `src/scripts/core/60-core-actions.js:937` |
| `caYm` | функція | `src/scripts/core/60-core-actions.js:938` |
| `caDs` | функція | `src/scripts/core/60-core-actions.js:939` |
| `caSid` | функція | `src/scripts/core/60-core-actions.js:940` |
| `caShift` | функція | `src/scripts/core/60-core-actions.js:942` |
| `caPlanFresh` | функція | `src/scripts/core/60-core-actions.js:943` |
| `caListRemove` | функція | `src/scripts/core/60-core-actions.js:990` |
| `caOpLocked` | функція | `src/scripts/core/60-core-actions.js:1070` |
| `ceSibs` | функція | `src/scripts/core/60-core-actions.js:1148` |
| `caBEnd` | функція | `src/scripts/core/60-core-actions.js:1261` |
| `caHour` | функція | `src/scripts/core/60-core-actions.js:1262` |
| `caHM` | функція | `src/scripts/core/60-core-actions.js:1263` |
| `caBusy` | функція | `src/scripts/core/60-core-actions.js:1265` |
| `caBusyWhy` | функція | `src/scripts/core/60-core-actions.js:1266` |
| `caDayOk` | функція | `src/scripts/core/60-core-actions.js:1267` |
| `caPlanFind` | функція | `src/scripts/core/60-core-actions.js:1269` |
| `caRemind` | функція | `src/scripts/core/60-core-actions.js:1278` |
| `caWalletOk` | функція | `src/scripts/core/60-core-actions.js:1428` |
| `caEnv` | функція | `src/scripts/core/60-core-actions.js:1429` |
| `caEnvName` | функція | `src/scripts/core/60-core-actions.js:1430` |
| `caEnvCurs` | функція | `src/scripts/core/60-core-actions.js:1431` |
| `listeners` | масив | `src/scripts/core/60-core-actions.js:1774` |
| `notify` | функція | `src/scripts/core/60-core-actions.js:1776` |
| `run` | функція | `src/scripts/core/60-core-actions.js:1778` |
| `C` | значення | `src/scripts/core/60-core-actions.js:1806` |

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

### `src/scripts/core/62-block-store.js` — 28 сутностей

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
| `bsSet` | функція | `src/scripts/core/62-block-store.js:73` |
| `bsCatchAt` | значення | `src/scripts/core/62-block-store.js:86` |
| `bsCatchup` | функція | `src/scripts/core/62-block-store.js:87` |
| `bsTrusted` | функція | `src/scripts/core/62-block-store.js:91` |
| `BS_LOOKS` | масив | `src/scripts/core/62-block-store.js:95` |
| `bsPv` | функція | `src/scripts/core/62-block-store.js:97` |
| `bsState` | обʼєкт | `src/scripts/core/62-block-store.js:138` |
| `bsBtn` | функція | `src/scripts/core/62-block-store.js:139` |
| `bsRow` | функція | `src/scripts/core/62-block-store.js:143` |
| `bsHomeHTML` | функція | `src/scripts/core/62-block-store.js:145` |
| `bsTrkHTML` | функція | `src/scripts/core/62-block-store.js:165` |
| `bsPageHTML` | функція | `src/scripts/core/62-block-store.js:170` |
| `bsRedraw` | функція | `src/scripts/core/62-block-store.js:185` |
| `bsToast` | функція | `src/scripts/core/62-block-store.js:195` |
| `bsOpen` | функція | `src/scripts/core/62-block-store.js:196` |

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
| `WS_PAL` | масив | `src/scripts/core/63-widget-sheet.js:44` |
| `wsName` | функція | `src/scripts/core/63-widget-sheet.js:45` |
| `wdSheet` | функція | `src/scripts/core/63-widget-sheet.js:50` |
| `wsGoal` | функція | `src/scripts/core/63-widget-sheet.js:346` |
| `wsQ` | функція | `src/scripts/core/63-widget-sheet.js:347` |
| `wdDup` | функція | `src/scripts/core/63-widget-sheet.js:350` |
| `wdRemove` | функція | `src/scripts/core/63-widget-sheet.js:356` |
| `t` | значення | `src/scripts/core/63-widget-sheet.js:373` |
| `hostOf` | функція | `src/scripts/core/63-widget-sheet.js:374` |
| `stop` | функція | `src/scripts/core/63-widget-sheet.js:375` |

### `src/scripts/core/64-rich-text.js` — 23 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `TX_RICH` | обʼєкт | `src/scripts/core/64-rich-text.js:7` |
| `TX_URL` | значення | `src/scripts/core/64-rich-text.js:8` |
| `TX_MARKS` | масив | `src/scripts/core/64-rich-text.js:10` |
| `TX_LINK` | значення | `src/scripts/core/64-rich-text.js:16` |
| `txHTML` | функція | `src/scripts/core/64-rich-text.js:18` |
| `txPlain` | функція | `src/scripts/core/64-rich-text.js:33` |
| `txPlainKeep` | функція | `src/scripts/core/64-rich-text.js:39` |
| `txHas` | функція | `src/scripts/core/64-rich-text.js:40` |
| `TX_BLOCK` | обʼєкт | `src/scripts/core/64-rich-text.js:42` |
| `txMarkOf` | функція | `src/scripts/core/64-rich-text.js:44` |
| `txMerge` | функція | `src/scripts/core/64-rich-text.js:54` |
| `txFromDom` | функція | `src/scripts/core/64-rich-text.js:59` |
| `txFromHTML` | функція | `src/scripts/core/64-rich-text.js:87` |
| `TX_MON` | масив | `src/scripts/core/64-rich-text.js:95` |
| `TX_DOW` | масив | `src/scripts/core/64-rich-text.js:96` |
| `TX_CUR` | обʼєкт | `src/scripts/core/64-rich-text.js:97` |
| `txDateOf` | функція | `src/scripts/core/64-rich-text.js:99` |
| `txMoneyOf` | функція | `src/scripts/core/64-rich-text.js:113` |
| `txFolderList` | функція | `src/scripts/core/64-rich-text.js:121` |
| `txReEsc` | функція | `src/scripts/core/64-rich-text.js:122` |
| `txChips` | функція | `src/scripts/core/64-rich-text.js:124` |
| `txLead` | функція | `src/scripts/core/64-rich-text.js:149` |
| `txChipCard` | функція | `src/scripts/core/64-rich-text.js:156` |

### `src/scripts/core/65-plan.js` — 83 сутностей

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
| `pnNowStars` | функція | `src/scripts/core/65-plan.js:180` |
| `pnNowPick` | функція | `src/scripts/core/65-plan.js:181` |
| `pnNowC` | значення | `src/scripts/core/65-plan.js:188` |
| `pnNowHTML` | функція | `src/scripts/core/65-plan.js:189` |
| `pnNowWait` | функція | `src/scripts/core/65-plan.js:213` |
| `pnNowGo` | функція | `src/scripts/core/65-plan.js:214` |
| `pnNowDone` | функція | `src/scripts/core/65-plan.js:221` |
| `pnShort` | функція | `src/scripts/core/65-plan.js:226` |
| `pnAddHTML` | функція | `src/scripts/core/65-plan.js:227` |
| `pnHoursHTML` | функція | `src/scripts/core/65-plan.js:230` |
| `pnQuadHTML` | функція | `src/scripts/core/65-plan.js:245` |
| `pnWkView` | значення | `src/scripts/core/65-plan.js:261` |
| `pnWkColor` | функція | `src/scripts/core/65-plan.js:262` |
| `pnWkCapHTML` | функція | `src/scripts/core/65-plan.js:263` |
| `pnWeekHTML` | функція | `src/scripts/core/65-plan.js:303` |
| `pnMonCapHTML` | функція | `src/scripts/core/65-plan.js:319` |
| `pnMonthHTML` | функція | `src/scripts/core/65-plan.js:330` |
| `pnYearHTML` | функція | `src/scripts/core/65-plan.js:347` |
| `pnRing` | функція | `src/scripts/core/65-plan.js:367` |
| `pnHead` | функція | `src/scripts/core/65-plan.js:371` |
| `pnInboxList` | функція | `src/scripts/core/65-plan.js:388` |
| `pnDaysBetween` | функція | `src/scripts/core/65-plan.js:392` |
| `pnInboxGoal` | функція | `src/scripts/core/65-plan.js:393` |
| `pnInboxRow` | функція | `src/scripts/core/65-plan.js:398` |
| `pnInboxHTML` | функція | `src/scripts/core/65-plan.js:405` |
| `pnInboxAdd` | функція | `src/scripts/core/65-plan.js:414` |
| `pnInboxAct` | функція | `src/scripts/core/65-plan.js:422` |
| `pnStrip` | функція | `src/scripts/core/65-plan.js:428` |
| `pnFlowHint` | функція | `src/scripts/core/65-plan.js:433` |
| `pnCapLine` | функція | `src/scripts/core/65-plan.js:438` |
| `pnRender` | функція | `src/scripts/core/65-plan.js:446` |
| `pnSave` | функція | `src/scripts/core/65-plan.js:476` |
| `pnSplit` | функція | `src/scripts/core/65-plan.js:477` |
| `pnToggleDone` | функція | `src/scripts/core/65-plan.js:478` |
| `pnToggleStar` | функція | `src/scripts/core/65-plan.js:484` |
| `pnFolderSheet` | функція | `src/scripts/core/65-plan.js:490` |
| `pnQuadSheet` | функція | `src/scripts/core/65-plan.js:497` |
| `pnOpen` | функція | `src/scripts/core/65-plan.js:503` |
| `pnAddTask` | функція | `src/scripts/core/65-plan.js:521` |
| `pnFlowOpen` | функція | `src/scripts/core/65-plan.js:529` |
| `pnBind` | функція | `src/scripts/core/65-plan.js:533` |
| `pnTop` | функція | `src/scripts/core/65-plan.js:605` |
| `pnIsOpen` | функція | `src/scripts/core/65-plan.js:606` |
| `goPlan` | функція | `src/scripts/core/65-plan.js:609` |
| `goPlanAt` | функція | `src/scripts/core/65-plan.js:618` |
| `goPlanInbox` | функція | `src/scripts/core/65-plan.js:633` |

### `src/scripts/core/66-year-planner.js` — 138 сутностей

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
| `ypNotReady` | функція | `src/scripts/core/66-year-planner.js:203` |
| `YP_SZ` | обʼєкт | `src/scripts/core/66-year-planner.js:206` |
| `ypSz` | функція | `src/scripts/core/66-year-planner.js:207` |
| `ypSzLabel` | функція | `src/scripts/core/66-year-planner.js:208` |
| `ypSetSz` | функція | `src/scripts/core/66-year-planner.js:209` |
| `ypSzTag` | функція | `src/scripts/core/66-year-planner.js:211` |
| `ypSzPick` | функція | `src/scripts/core/66-year-planner.js:212` |
| `ypSzSum` | функція | `src/scripts/core/66-year-planner.js:214` |
| `ypSzSumTxt` | функція | `src/scripts/core/66-year-planner.js:220` |
| `ypAiWeekLoad` | функція | `src/scripts/core/66-year-planner.js:223` |
| `ypSizeSheet` | функція | `src/scripts/core/66-year-planner.js:237` |
| `ypPushTask` | функція | `src/scripts/core/66-year-planner.js:242` |
| `ypRoad` | функція | `src/scripts/core/66-year-planner.js:255` |
| `ypEmpty` | функція | `src/scripts/core/66-year-planner.js:267` |
| `ypTitle` | функція | `src/scripts/core/66-year-planner.js:278` |
| `ypHTML` | функція | `src/scripts/core/66-year-planner.js:282` |
| `ypRender` | функція | `src/scripts/core/66-year-planner.js:306` |
| `ypBind` | функція | `src/scripts/core/66-year-planner.js:315` |
| `ypItemGoalId` | функція | `src/scripts/core/66-year-planner.js:362` |
| `ypGoalChip` | функція | `src/scripts/core/66-year-planner.js:363` |
| `ypPerMonthAll` | функція | `src/scripts/core/66-year-planner.js:368` |
| `ypMonthSavedAll` | функція | `src/scripts/core/66-year-planner.js:369` |
| `ypPlanMonthHTML` | функція | `src/scripts/core/66-year-planner.js:370` |
| `ypPlanYearMs` | функція | `src/scripts/core/66-year-planner.js:382` |
| `ypPlanYearFoot` | функція | `src/scripts/core/66-year-planner.js:388` |
| `ypPlanBind` | функція | `src/scripts/core/66-year-planner.js:396` |
| `ypWishOf` | функція | `src/scripts/core/66-year-planner.js:412` |
| `ypDoneHTML` | функція | `src/scripts/core/66-year-planner.js:413` |
| `ypDoneShelf` | функція | `src/scripts/core/66-year-planner.js:421` |
| `ypProofPhoto` | функція | `src/scripts/core/66-year-planner.js:428` |
| `ypMoveToDone` | функція | `src/scripts/core/66-year-planner.js:455` |
| `ypHomeHint` | функція | `src/scripts/core/66-year-planner.js:469` |
| `ypGoalsOfFolder` | функція | `src/scripts/core/66-year-planner.js:483` |
| `ypFolderGoalPhoto` | функція | `src/scripts/core/66-year-planner.js:484` |
| `ypFolderGoalFocus` | функція | `src/scripts/core/66-year-planner.js:485` |
| `ypFolderGoalHTML` | функція | `src/scripts/core/66-year-planner.js:486` |
| `ypFolderGoalBind` | функція | `src/scripts/core/66-year-planner.js:503` |
| `ypFlowAsk` | функція | `src/scripts/core/66-year-planner.js:512` |
| `ypWeekendHint` | функція | `src/scripts/core/66-year-planner.js:521` |
| `ypFlowOpenNext` | функція | `src/scripts/core/66-year-planner.js:526` |
| `ypFlowOpen` | функція | `src/scripts/core/66-year-planner.js:533` |
| `ypDock` | функція | `src/scripts/core/66-year-planner.js:538` |
| `YP_BATCH_MAX` | значення | `src/scripts/core/66-year-planner.js:549` |
| `YP_TYPE_UK` | обʼєкт | `src/scripts/core/66-year-planner.js:550` |
| `YP_TYPE_EN` | обʼєкт | `src/scripts/core/66-year-planner.js:551` |
| `ypYm` | функція | `src/scripts/core/66-year-planner.js:552` |
| `ypBatchPrepare` | функція | `src/scripts/core/66-year-planner.js:554` |
| `ypBatchSheet` | функція | `src/scripts/core/66-year-planner.js:635` |
| `ypBatchApply` | функція | `src/scripts/core/66-year-planner.js:665` |
| `ypBatchUndo` | функція | `src/scripts/core/66-year-planner.js:718` |
| `ypView` | значення | `src/scripts/core/66-year-planner.js:759` |
| `ypFromWall` | значення | `src/scripts/core/66-year-planner.js:760` |
| `ypWallF` | значення | `src/scripts/core/66-year-planner.js:761` |
| `ypTab` | функція | `src/scripts/core/66-year-planner.js:764` |
| `ypSetTab` | функція | `src/scripts/core/66-year-planner.js:765` |
| `YP_SENS` | масив | `src/scripts/core/66-year-planner.js:768` |
| `ypPrefs` | функція | `src/scripts/core/66-year-planner.js:769` |
| `ypSetPref` | функція | `src/scripts/core/66-year-planner.js:773` |
| `ypStartDs` | функція | `src/scripts/core/66-year-planner.js:780` |
| `ypPrevYm` | функція | `src/scripts/core/66-year-planner.js:786` |
| `ypStatus` | функція | `src/scripts/core/66-year-planner.js:791` |
| `ypStatusTxt` | функція | `src/scripts/core/66-year-planner.js:822` |
| `ypStatusRow` | функція | `src/scripts/core/66-year-planner.js:826` |
| `ypDaysTxt` | функція | `src/scripts/core/66-year-planner.js:830` |
| `ypNearestGoal` | функція | `src/scripts/core/66-year-planner.js:836` |
| `window.ypNearest` | функція | `src/scripts/core/66-year-planner.js:841` |
| `ypDoneGoals` | функція | `src/scripts/core/66-year-planner.js:842` |
| `ypWallCard` | функція | `src/scripts/core/66-year-planner.js:846` |
| `ypWallWeek` | функція | `src/scripts/core/66-year-planner.js:863` |
| `ypWallMoney` | функція | `src/scripts/core/66-year-planner.js:872` |
| `ypWallLine` | функція | `src/scripts/core/66-year-planner.js:879` |
| `ypWallHTML` | функція | `src/scripts/core/66-year-planner.js:888` |
| `ypWallBind` | функція | `src/scripts/core/66-year-planner.js:922` |
| `ypTodayTasks` | функція | `src/scripts/core/66-year-planner.js:957` |
| `ypPathToday` | функція | `src/scripts/core/66-year-planner.js:963` |
| `ypPathBehind` | функція | `src/scripts/core/66-year-planner.js:973` |
| `ypNext` | функція | `src/scripts/core/66-year-planner.js:980` |
| `ypChips` | функція | `src/scripts/core/66-year-planner.js:985` |
| `ypPathHero` | функція | `src/scripts/core/66-year-planner.js:992` |
| `ypQBar` | функція | `src/scripts/core/66-year-planner.js:1004` |
| `ypPathRow` | функція | `src/scripts/core/66-year-planner.js:1008` |
| `ypPathHTML` | функція | `src/scripts/core/66-year-planner.js:1023` |
| `ypQuickStep` | функція | `src/scripts/core/66-year-planner.js:1037` |
| `ypSwipeBind` | функція | `src/scripts/core/66-year-planner.js:1047` |
| `ypAddTodayStep` | функція | `src/scripts/core/66-year-planner.js:1066` |
| `ypFlowCatchAll` | функція | `src/scripts/core/66-year-planner.js:1075` |
| `ypPop` | функція | `src/scripts/core/66-year-planner.js:1086` |
| `ypSettings` | функція | `src/scripts/core/66-year-planner.js:1108` |
| `ypMenu` | функція | `src/scripts/core/66-year-planner.js:1128` |
| `ypTry` | функція | `src/scripts/core/66-year-planner.js:1137` |
| `ypMoveMsPlan` | функція | `src/scripts/core/66-year-planner.js:1139` |
| `ypMoveMsSet` | функція | `src/scripts/core/66-year-planner.js:1144` |
| `ypFinishPlan` | функція | `src/scripts/core/66-year-planner.js:1146` |
| `ypUndoToast` | функція | `src/scripts/core/66-year-planner.js:1157` |
| `ypAfter` | функція | `src/scripts/core/66-year-planner.js:1166` |
| `ypCatch` | функція | `src/scripts/core/66-year-planner.js:1171` |
| `ypDateTxt` | функція | `src/scripts/core/66-year-planner.js:1214` |
| `ypFlowCatch` | функція | `src/scripts/core/66-year-planner.js:1218` |
| `ypRefresh` | функція | `src/scripts/core/66-year-planner.js:1228` |
| `goYearPlanBack` | функція | `src/scripts/core/66-year-planner.js:1229` |
| `goYearPlan` | функція | `src/scripts/core/66-year-planner.js:1230` |
| `window.goYearPlan` | значення | `src/scripts/core/66-year-planner.js:1239` |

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

### `src/scripts/core/71-lenses.js` — 32 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `tdManual` | значення | `src/scripts/core/71-lenses.js:16` |
| `tdOpen` | значення | `src/scripts/core/71-lenses.js:17` |
| `TD_NAMES` | обʼєкт | `src/scripts/core/71-lenses.js:18` |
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
| `tdRes` | функція | `src/scripts/core/71-lenses.js:65` |
| `tdPlan` | функція | `src/scripts/core/71-lenses.js:84` |
| `tdRender` | функція | `src/scripts/core/71-lenses.js:96` |
| `window.tdRender` | значення | `src/scripts/core/71-lenses.js:134` |
| `tdIntent` | функція | `src/scripts/core/71-lenses.js:140` |
| `window.tdIntent` | значення | `src/scripts/core/71-lenses.js:183` |
| `tdFolderFind` | функція | `src/scripts/core/71-lenses.js:186` |
| `tdFolderCardHTML` | функція | `src/scripts/core/71-lenses.js:197` |
| `window.tdFolderCardHTML` | значення | `src/scripts/core/71-lenses.js:212` |
| `tdEn` | функція | `src/scripts/core/71-lenses.js:218` |
| `tdGoalsCardHTML` | функція | `src/scripts/core/71-lenses.js:219` |
| `window.tdGoalsCardHTML` | значення | `src/scripts/core/71-lenses.js:236` |
| `tdWaitCard` | функція | `src/scripts/core/71-lenses.js:244` |
| `tdDayItems` | функція | `src/scripts/core/71-lenses.js:246` |
| `tdDayCardHTML` | функція | `src/scripts/core/71-lenses.js:253` |
| `window.tdDayCardHTML` | значення | `src/scripts/core/71-lenses.js:273` |
| `tdWalletCardHTML` | функція | `src/scripts/core/71-lenses.js:275` |
| `window.tdWalletCardHTML` | значення | `src/scripts/core/71-lenses.js:296` |
| `tdSoon` | функція | `src/scripts/core/71-lenses.js:317` |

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

### `src/scripts/core/77-mcp-inbox.js` — 32 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `IN` | значення | `src/scripts/core/77-mcp-inbox.js:27` |
| `MAX` | значення | `src/scripts/core/77-mcp-inbox.js:28` |
| `DONE_KEEP` | значення | `src/scripts/core/77-mcp-inbox.js:29` |
| `STALE_MS` | значення | `src/scripts/core/77-mcp-inbox.js:30` |
| `GAP_MS` | значення | `src/scripts/core/77-mcp-inbox.js:31` |
| `ID` | значення | `src/scripts/core/77-mcp-inbox.js:34` |
| `BLOCK_KEYS` | обʼєкт | `src/scripts/core/77-mcp-inbox.js:35` |
| `MCP_OPS` | обʼєкт | `src/scripts/core/77-mcp-inbox.js:36` |
| `own` | функція | `src/scripts/core/77-mcp-inbox.js:95` |
| `BAD_ID` | обʼєкт | `src/scripts/core/77-mcp-inbox.js:96` |
| `MID_RE` | значення | `src/scripts/core/77-mcp-inbox.js:97` |
| `isId` | функція | `src/scripts/core/77-mcp-inbox.js:98` |
| `mcField` | функція | `src/scripts/core/77-mcp-inbox.js:99` |
| `MC_SECTION` | функція | `src/scripts/core/77-mcp-inbox.js:128` |
| `mcCheck` | функція | `src/scripts/core/77-mcp-inbox.js:129` |
| `mcDev` | функція | `src/scripts/core/77-mcp-inbox.js:143` |
| `mcRest` | функція | `src/scripts/core/77-mcp-inbox.js:147` |
| `mcRead` | функція | `src/scripts/core/77-mcp-inbox.js:157` |
| `mcWriteDone` | функція | `src/scripts/core/77-mcp-inbox.js:163` |
| `blank` | функція | `src/scripts/core/77-mcp-inbox.js:177` |
| `doneMap` | функція | `src/scripts/core/77-mcp-inbox.js:178` |
| `mcTrim` | функція | `src/scripts/core/77-mcp-inbox.js:183` |
| `mcUpdateDone` | функція | `src/scripts/core/77-mcp-inbox.js:191` |
| `busy` | значення | `src/scripts/core/77-mcp-inbox.js:204` |
| `mcReady` | функція | `src/scripts/core/77-mcp-inbox.js:205` |
| `mcTick` | функція | `src/scripts/core/77-mcp-inbox.js:216` |
| `mcPass` | функція | `src/scripts/core/77-mcp-inbox.js:223` |
| `mcSaveResults` | функція | `src/scripts/core/77-mcp-inbox.js:322` |
| `PEND` | значення | `src/scripts/core/77-mcp-inbox.js:329` |
| `mcPendGet` | функція | `src/scripts/core/77-mcp-inbox.js:330` |
| `mcPendSet` | функція | `src/scripts/core/77-mcp-inbox.js:332` |
| `window.__mcpInbox` | обʼєкт | `src/scripts/core/77-mcp-inbox.js:342` |

### `src/scripts/core/78-now.js` — 17 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `NW_T` | обʼєкт | `src/scripts/core/78-now.js:14` |
| `nwT` | функція | `src/scripts/core/78-now.js:31` |
| `nwReady` | функція | `src/scripts/core/78-now.js:33` |
| `nwStars` | функція | `src/scripts/core/78-now.js:36` |
| `nwOverdue` | функція | `src/scripts/core/78-now.js:43` |
| `nwMain` | значення | `src/scripts/core/78-now.js:57` |
| `nwHTML` | функція | `src/scripts/core/78-now.js:58` |
| `nwLS` | функція | `src/scripts/core/78-now.js:85` |
| `nwEveH` | функція | `src/scripts/core/78-now.js:86` |
| `nwEveOn` | функція | `src/scripts/core/78-now.js:87` |
| `nwTmr` | функція | `src/scripts/core/78-now.js:88` |
| `nwDayItems` | функція | `src/scripts/core/78-now.js:90` |
| `nwDayMoney` | функція | `src/scripts/core/78-now.js:96` |
| `nwEveHTML` | функція | `src/scripts/core/78-now.js:103` |
| `nwEveBind` | функція | `src/scripts/core/78-now.js:122` |
| `nwRender` | функція | `src/scripts/core/78-now.js:143` |
| `nwBind` | функція | `src/scripts/core/78-now.js:158` |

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

### `src/scripts/page-editor/01-palette.js` — 18 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `PGS_CATS` | масив | `src/scripts/page-editor/01-palette.js:5` |
| `pgsCatOf` | функція | `src/scripts/page-editor/01-palette.js:16` |
| `CATALOG` | значення | `src/scripts/page-editor/01-palette.js:21` |
| `PGS_SYN` | обʼєкт | `src/scripts/page-editor/01-palette.js:25` |
| `PGS_ICONS` | обʼєкт | `src/scripts/page-editor/01-palette.js:59` |
| `pgsIc` | функція | `src/scripts/page-editor/01-palette.js:132` |
| `bridge` | функція | `src/scripts/page-editor/01-palette.js:134` |
| `editor` | значення | `src/scripts/page-editor/01-palette.js:135` |
| `scr` | значення | `src/scripts/page-editor/01-palette.js:136` |
| `uid` | функція | `src/scripts/page-editor/01-palette.js:137` |
| `esc` | функція | `src/scripts/page-editor/01-palette.js:138` |
| `txtOf` | функція | `src/scripts/page-editor/01-palette.js:141` |
| `setTxt` | функція | `src/scripts/page-editor/01-palette.js:142` |
| `locate` | функція | `src/scripts/page-editor/01-palette.js:144` |
| `save` | функція | `src/scripts/page-editor/01-palette.js:152` |
| `moveBlock` | функція | `src/scripts/page-editor/01-palette.js:156` |
| `snapshotArr` | функція | `src/scripts/page-editor/01-palette.js:178` |
| `restoreArr` | функція | `src/scripts/page-editor/01-palette.js:179` |

### `src/scripts/page-editor/02-block-styles.js` — 68 сутностей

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
| `pgBookHTML` | функція | `src/scripts/page-editor/02-block-styles.js:294` |
| `inner` | функція | `src/scripts/page-editor/02-block-styles.js:305` |
| `dbEnsure` | функція | `src/scripts/page-editor/02-block-styles.js:575` |
| `dbHTML` | функція | `src/scripts/page-editor/02-block-styles.js:592` |
| `pgSgBusy` | значення | `src/scripts/page-editor/02-block-styles.js:642` |
| `pgSgPlace` | функція | `src/scripts/page-editor/02-block-styles.js:643` |
| `PGLAST` | значення | `src/scripts/page-editor/02-block-styles.js:651` |
| `pgLastGet` | функція | `src/scripts/page-editor/02-block-styles.js:652` |
| `pgLastSet` | функція | `src/scripts/page-editor/02-block-styles.js:653` |
| `PGRECENT` | значення | `src/scripts/page-editor/02-block-styles.js:655` |
| `pgRecentGet` | функція | `src/scripts/page-editor/02-block-styles.js:656` |
| `pgRecentAdd` | функція | `src/scripts/page-editor/02-block-styles.js:657` |
| `renderList` | функція | `src/scripts/page-editor/02-block-styles.js:658` |
| `renderBoardBlock` | функція | `src/scripts/page-editor/02-block-styles.js:678` |
| `renderRowBlock` | функція | `src/scripts/page-editor/02-block-styles.js:713` |
| `renumber` | функція | `src/scripts/page-editor/02-block-styles.js:730` |
| `pgPath` | масив | `src/scripts/page-editor/02-block-styles.js:732` |
| `pgResolve` | функція | `src/scripts/page-editor/02-block-styles.js:733` |
| `pgHeaStrip` | функція | `src/scripts/page-editor/02-block-styles.js:743` |
| `render` | функція | `src/scripts/page-editor/02-block-styles.js:759` |
| `fillWidgetHosts` | функція | `src/scripts/page-editor/02-block-styles.js:795` |
| `window.__pgWidgetsSync` | функція | `src/scripts/page-editor/02-block-styles.js:807` |
| `caretEnd` | функція | `src/scripts/page-editor/02-block-styles.js:813` |
| `slashCtx` | значення | `src/scripts/page-editor/02-block-styles.js:816` |
| `slash` | значення | `src/scripts/page-editor/02-block-styles.js:894` |
| `srail` | значення | `src/scripts/page-editor/02-block-styles.js:896` |
| `pgsCat` | значення | `src/scripts/page-editor/02-block-styles.js:897` |
| `pgsGotOk` | функція | `src/scripts/page-editor/02-block-styles.js:899` |
| `pgsMatch` | функція | `src/scripts/page-editor/02-block-styles.js:900` |
| `pgsHiddenN` | функція | `src/scripts/page-editor/02-block-styles.js:907` |
| `pgsShopOpen` | функція | `src/scripts/page-editor/02-block-styles.js:909` |
| `pgsFiltered` | функція | `src/scripts/page-editor/02-block-styles.js:910` |
| `buildRail` | функція | `src/scripts/page-editor/02-block-styles.js:915` |
| `buildSlash` | функція | `src/scripts/page-editor/02-block-styles.js:929` |

### `src/scripts/page-editor/03-premium-pack.js` — 63 сутностей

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
| `openBmenu` | функція | `src/scripts/page-editor/03-premium-pack.js:690` |
| `lmenu` | значення | `src/scripts/page-editor/03-premium-pack.js:739` |
| `lmenuOpen` | функція | `src/scripts/page-editor/03-premium-pack.js:745` |
| `lmenuHide` | функція | `src/scripts/page-editor/03-premium-pack.js:757` |
| `lmenuClose` | функція | `src/scripts/page-editor/03-premium-pack.js:758` |
| `closeBmenu` | функція | `src/scripts/page-editor/03-premium-pack.js:768` |
| `bmRun` | функція | `src/scripts/page-editor/03-premium-pack.js:773` |
| `pgCaretOff` | функція | `src/scripts/page-editor/03-premium-pack.js:843` |
| `pgCaretAt` | функція | `src/scripts/page-editor/03-premium-pack.js:849` |
| `pgKeyOp` | значення | `src/scripts/page-editor/03-premium-pack.js:862` |
| `THKEY` | значення | `src/scripts/page-editor/03-premium-pack.js:895` |
| `applyTheme` | функція | `src/scripts/page-editor/03-premium-pack.js:896` |
| `pageThemeDefault` | функція | `src/scripts/page-editor/03-premium-pack.js:901` |
| `window.__pgThemeAuto` | функція | `src/scripts/page-editor/03-premium-pack.js:910` |
| `window.__pgThemeIsAuto` | функція | `src/scripts/page-editor/03-premium-pack.js:911` |
| `pgTitle` | значення | `src/scripts/page-editor/03-premium-pack.js:925` |
| `pgTitleCommit` | функція | `src/scripts/page-editor/03-premium-pack.js:928` |
| `addBtn` | значення | `src/scripts/page-editor/03-premium-pack.js:947` |
| `pgLastEdit` | значення | `src/scripts/page-editor/03-premium-pack.js:949` |
| `pgTrackEdit` | функція | `src/scripts/page-editor/03-premium-pack.js:952` |
| `pgAddViaMenu` | функція | `src/scripts/page-editor/03-premium-pack.js:959` |
| `pgcApi` | значення | `src/scripts/page-editor/03-premium-pack.js:974` |
| `CD_MONTHS` | масив | `src/scripts/page-editor/03-premium-pack.js:1216` |
| `cdFmt` | функція | `src/scripts/page-editor/03-premium-pack.js:1217` |
| `cdHTML` | функція | `src/scripts/page-editor/03-premium-pack.js:1222` |

### `src/scripts/page-editor/04-table.js` — 25 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `TB_TY` | обʼєкт | `src/scripts/page-editor/04-table.js:7` |
| `TB_ST` | масив | `src/scripts/page-editor/04-table.js:8` |
| `TB_MAXC` | значення | `src/scripts/page-editor/04-table.js:9` |
| `tbId` | функція | `src/scripts/page-editor/04-table.js:10` |
| `tbHasTy` | функція | `src/scripts/page-editor/04-table.js:12` |
| `tbOkId` | функція | `src/scripts/page-editor/04-table.js:13` |
| `tbCols` | функція | `src/scripts/page-editor/04-table.js:14` |
| `tbRows` | функція | `src/scripts/page-editor/04-table.js:15` |
| `tbYm` | функція | `src/scripts/page-editor/04-table.js:16` |
| `tbDays` | функція | `src/scripts/page-editor/04-table.js:17` |
| `tbFolder` | функція | `src/scripts/page-editor/04-table.js:18` |
| `tbPlanMin` | функція | `src/scripts/page-editor/04-table.js:20` |
| `tbRowDate` | функція | `src/scripts/page-editor/04-table.js:25` |
| `tbNum` | функція | `src/scripts/page-editor/04-table.js:26` |
| `tbFmt` | функція | `src/scripts/page-editor/04-table.js:27` |
| `tbCellHTML` | функція | `src/scripts/page-editor/04-table.js:28` |
| `tbHTML` | функція | `src/scripts/page-editor/04-table.js:36` |
| `tbTitleCol` | функція | `src/scripts/page-editor/04-table.js:76` |
| `tbBoardHTML` | функція | `src/scripts/page-editor/04-table.js:77` |
| `tbCalHTML` | функція | `src/scripts/page-editor/04-table.js:94` |
| `tbLoc` | функція | `src/scripts/page-editor/04-table.js:106` |
| `tbCellObj` | функція | `src/scripts/page-editor/04-table.js:107` |
| `tbSetUndo` | функція | `src/scripts/page-editor/04-table.js:109` |
| `tbColSheet` | функція | `src/scripts/page-editor/04-table.js:174` |
| `tbCfgSheet` | функція | `src/scripts/page-editor/04-table.js:202` |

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
| `PG_PREVIEW_EP` | значення | `src/scripts/page-editor/08-w-projects-hub.js:414` |
| `pgPvBusy` | обʼєкт | `src/scripts/page-editor/08-w-projects-hub.js:415` |
| `PG_ONCE_URL` | значення | `src/scripts/page-editor/08-w-projects-hub.js:417` |
| `pgPvMark` | функція | `src/scripts/page-editor/08-w-projects-hub.js:418` |
| `pgShrinkData` | функція | `src/scripts/page-editor/08-w-projects-hub.js:424` |
| `pgPreview` | функція | `src/scripts/page-editor/08-w-projects-hub.js:437` |
| `pgPickPhoto` | функція | `src/scripts/page-editor/08-w-projects-hub.js:478` |
| `PGPH_SIZES` | масив | `src/scripts/page-editor/08-w-projects-hub.js:503` |
| `pgSzBox` | значення | `src/scripts/page-editor/08-w-projects-hub.js:504` |
| `pgSzBuild` | функція | `src/scripts/page-editor/08-w-projects-hub.js:505` |
| `pgSzSync` | функція | `src/scripts/page-editor/08-w-projects-hub.js:533` |
| `pgSzClose` | функція | `src/scripts/page-editor/08-w-projects-hub.js:540` |
| `pgPhotoSizeSheet` | функція | `src/scripts/page-editor/08-w-projects-hub.js:541` |
| `pgPhotoMenu` | функція | `src/scripts/page-editor/08-w-projects-hub.js:544` |
| `pgRz` | значення | `src/scripts/page-editor/08-w-projects-hub.js:565` |
| `COVKEY` | значення | `src/scripts/page-editor/08-w-projects-hub.js:587` |
| `covers` | обʼєкт | `src/scripts/page-editor/08-w-projects-hub.js:588` |
| `covIsData` | функція | `src/scripts/page-editor/08-w-projects-hub.js:623` |
| `covStore` | функція | `src/scripts/page-editor/08-w-projects-hub.js:624` |
| `covDropImg` | функція | `src/scripts/page-editor/08-w-projects-hub.js:630` |
| `covRetryT` | значення | `src/scripts/page-editor/08-w-projects-hub.js:638` |
| `covImgUrl` | функція | `src/scripts/page-editor/08-w-projects-hub.js:639` |
| `covSaveT` | значення | `src/scripts/page-editor/08-w-projects-hub.js:649` |
| `saveCovers` | функція | `src/scripts/page-editor/08-w-projects-hub.js:650` |
| `saveCoversSoon` | функція | `src/scripts/page-editor/08-w-projects-hub.js:659` |
| `flushCovers` | функція | `src/scripts/page-editor/08-w-projects-hub.js:663` |
| `COV_GRADS` | масив | `src/scripts/page-editor/08-w-projects-hub.js:673` |
| `covEl` | значення | `src/scripts/page-editor/08-w-projects-hub.js:679` |
| `covKey` | функція | `src/scripts/page-editor/08-w-projects-hub.js:699` |
| `covMenuHTML` | функція | `src/scripts/page-editor/08-w-projects-hub.js:700` |
| `renderCover` | функція | `src/scripts/page-editor/08-w-projects-hub.js:707` |
| `covPickPhoto` | функція | `src/scripts/page-editor/08-w-projects-hub.js:739` |
| `covEdBox` | значення | `src/scripts/page-editor/08-w-projects-hub.js:782` |
| `covEdState` | функція | `src/scripts/page-editor/08-w-projects-hub.js:783` |
| `covEdSync` | функція | `src/scripts/page-editor/08-w-projects-hub.js:789` |
| `covEdBuild` | функція | `src/scripts/page-editor/08-w-projects-hub.js:802` |
| `covEdOpen` | функція | `src/scripts/page-editor/08-w-projects-hub.js:856` |
| `covEdClose` | функція | `src/scripts/page-editor/08-w-projects-hub.js:857` |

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
| `WG` | значення | `tools/mcp-blocks.mjs:70` |
| `WIDGET_ADD` | значення | `tools/mcp-blocks.mjs:71` |
| `WIDGET` | значення | `tools/mcp-blocks.mjs:72` |
| `build` | функція | `tools/mcp-blocks.mjs:74` |
| `START` | значення | `tools/mcp-blocks.mjs:94` |
| `END` | значення | `tools/mcp-blocks.mjs:95` |
| `render` | функція | `tools/mcp-blocks.mjs:96` |
| `want` | значення | `tools/mcp-blocks.mjs:102` |
| `src` | значення | `tools/mcp-blocks.mjs:103` |
| `a` | значення | `tools/mcp-blocks.mjs:104` |
| `have` | значення | `tools/mcp-blocks.mjs:106` |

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

### `tools/smoke.js` — 5 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `path` | значення | `tools/smoke.js:7` |
| `target` | функція | `tools/smoke.js:9` |
| `SCREENS` | масив | `tools/smoke.js:11` |
| `NOISE` | значення | `tools/smoke.js:14` |
| `errors` | масив | `tools/smoke.js:15` |

### `tools/sync-fake-cloud.js` — 24 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `fs` | значення | `tools/sync-fake-cloud.js:14` |
| `os` | значення | `tools/sync-fake-cloud.js:15` |
| `path` | значення | `tools/sync-fake-cloud.js:16` |
| `sleep` | функція | `tools/sync-fake-cloud.js:19` |
| `jsonbOrder` | функція | `tools/sync-fake-cloud.js:21` |
| `likeRe` | функція | `tools/sync-fake-cloud.js:31` |
| `createCloud` | функція | `tools/sync-fake-cloud.js:33` |
| `PRELOAD` | значення | `tools/sync-fake-cloud.js:189` |
| `CFG` | значення | `tools/sync-fake-cloud.js:191` |
| `realNow` | значення | `tools/sync-fake-cloud.js:194` |
| `off` | значення | `tools/sync-fake-cloud.js:195` |
| `window.__testClock` | обʼєкт | `tools/sync-fake-cloud.js:197` |
| `harness` | функція | `tools/sync-fake-cloud.js:203` |
| `window.__testOffline` | функція | `tools/sync-fake-cloud.js:204` |
| `Q` | функція | `tools/sync-fake-cloud.js:205` |
| `r` | обʼєкт | `tools/sync-fake-cloud.js:206` |
| `p` | значення | `tools/sync-fake-cloud.js:207` |
| `api` | обʼєкт | `tools/sync-fake-cloud.js:208` |
| `px` | обʼєкт | `tools/sync-fake-cloud.js:223` |
| `msg` | значення | `tools/sync-fake-cloud.js:225` |
| `session` | значення | `tools/sync-fake-cloud.js:230` |
| `auth` | обʼєкт | `tools/sync-fake-cloud.js:233` |
| `window.supabase` | обʼєкт | `tools/sync-fake-cloud.js:240` |
| `writePreload` | функція | `tools/sync-fake-cloud.js:244` |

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

### `worker/flow-ai-worker.js` — 36 сутностей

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
| `AUTH_TTL_MS` | значення | `worker/flow-ai-worker.js:157` |
| `authSeen` | обʼєкт | `worker/flow-ai-worker.js:158` |
| `isThirdPartyToken` | функція | `worker/flow-ai-worker.js:167` |
| `authProblem` | функція | `worker/flow-ai-worker.js:179` |
| `GUEST_WINDOW_MS` | значення | `worker/flow-ai-worker.js:233` |
| `GUEST_PER_DAY_MAX` | значення | `worker/flow-ai-worker.js:234` |
| `GUEST_CAP` | обʼєкт | `worker/flow-ai-worker.js:235` |
| `GUEST_ALL_PER_DAY` | значення | `worker/flow-ai-worker.js:236` |
| `GUEST_BODY_MAX` | значення | `worker/flow-ai-worker.js:237` |
| `GUEST_AUDIO_MAX` | значення | `worker/flow-ai-worker.js:238` |
| `GUEST_IPS_MAX` | значення | `worker/flow-ai-worker.js:239` |
| `GUEST_OVER_TEXT` | значення | `worker/flow-ai-worker.js:240` |
| `guestHits` | обʼєкт | `worker/flow-ai-worker.js:241` |
| `guestAll` | обʼєкт | `worker/flow-ai-worker.js:242` |
| `guestSwept` | значення | `worker/flow-ai-worker.js:243` |
| `guestPerDay` | функція | `worker/flow-ai-worker.js:245` |
| `guestOver` | функція | `worker/flow-ai-worker.js:253` |
| `isNewUserMessage` | функція | `worker/flow-ai-worker.js:280` |
| `EL11_VOICE_DEFAULT` | значення | `worker/flow-ai-worker.js:294` |
| `TTS_VOICES` | масив | `worker/flow-ai-worker.js:296` |
| `UPSTREAM_TIMEOUT_MS` | значення | `worker/flow-ai-worker.js:300` |
| `base64FromBytes` | функція | `worker/flow-ai-worker.js:734` |
| `xmlEsc` | функція | `worker/flow-ai-worker.js:743` |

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
| `all` | масив | `worker/test-mcp-worker.mjs:548` |
| `orig` | значення | `worker/test-mcp-worker.mjs:549` |
| `src` | значення | `worker/test-mcp-worker.mjs:558` |
| `writes` | функція | `worker/test-mcp-worker.mjs:559` |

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

### `worker/test-worker.mjs` — 11 сутностей

| Імʼя | Вид | Де |
|---|---|---|
| `file` | значення | `worker/test-worker.mjs:8` |
| `worker` | значення | `worker/test-worker.mjs:9` |
| `sent` | масив | `worker/test-worker.mjs:11` |
| `toAnthropic` | функція | `worker/test-worker.mjs:22` |
| `lastPayload` | функція | `worker/test-worker.mjs:23` |
| `GH` | значення | `worker/test-worker.mjs:25` |
| `ipN` | значення | `worker/test-worker.mjs:26` |
| `call` | функція | `worker/test-worker.mjs:27` |
| `msgs` | масив | `worker/test-worker.mjs:35` |
| `fails` | значення | `worker/test-worker.mjs:37` |
| `check` | функція | `worker/test-worker.mjs:38` |
