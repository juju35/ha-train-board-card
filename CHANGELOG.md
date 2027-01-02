# Changelog

## 1.8.1 - 2027-01-02

### Fixes
- The brand badge of Public Transport shows the current icon of the integration.

## 1.8.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.7.1 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.

## 1.7.0 - 2026-12-22

### Features
- The illustrated header is redrawn, day and night: a brick station with its clock tower and its glass canopy, the catenary, a departures board in the status' colour and a high-speed train.
- The train leaves to the left, fading out before the text, on the departures; it comes in from the right and stops on the arrivals.
- The picture fades in right of the text, whatever the length of the title and the width of the card.

## 1.6.2 - 2026-12-10

### Fixes
- **The cards no longer stay in English on the first opening of the app**: only English ships in the bundle, every other language is fetched when a card first needs it, and the cards are redrawn once it is in. That redraw only reached the cards attached to the page, while Home Assistant builds a view's cards and gives them their state before attaching them (one by one in the masonry view, and a cached view keeps them detached): a card drawn in English meanwhile kept English until the page was reloaded, whatever its `language` option. Every card and visual editor configured so far is now redrawn, attached or not; the language picked in Home Assistant's profile is fetched at start-up even when the page does not show it yet; and a language file that fails to load (a cold start, a network hiccup) is fetched again a few times, with a growing delay, instead of leaving English for good.

## 1.6.1 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the pill.

## 1.6.0 - 2026-11-26

### Features
- A **day separator** in the board (« Tomorrow », then the date) when the list runs into the next day — evening lists of GTFS2 timetables going from 20:10 to 05:14.
- `show_arrival_time` option (on by default, also in the visual editor): the arrival time at the destination after the train in the Departures tab (`→ 11:42`), for GTFS2 route sensors.

### Fixes
- GTFS2 with SNCF TER data: a line name as route short name (« C17 ») is shown whole in the pill, in the route's colour, instead of being split into a « C » type and a « 17 » train number; the category comes from the trip id (`…:TER:…`), so the train type filter works with `TER`. When the headsign holds the train number (« 847428 »), the destination stop is shown as the destination and the headsign as the train number (hidden by `show_train_number: false`). A `None` trip short name is no longer shown as a train number, in both tabs. Fixes #29.

## 1.5.0 - 2026-11-25

### Features
- **GTFS2** support ([vingerha/gtfs2](https://github.com/vingerha/gtfs2)): the route sensor of any GTFS feed — e.g. SNCF's open data, which needs no token now that the free Navitia access is gone. The next departures with their headsign, route short name and arrival time, the train number of the next one, the GTFS-RT expected times (status pills and delays) when the real-time feed is set, and the stop alerts; the platform column stays hidden (a GTFS timetable has none). A route sensor also works as `arrival_entity`. Detected automatically, or forced with `integration: gtfs2` (also in the visual editor); the SNCF badge when the feed's agency is SNCF. Train Traveler is unchanged. Closes #26.

### Fixes
- Detection: an entity whose `next_departures` holds plain times (GTFS2) no longer stops the detection of the other integrations with an error.

## 1.4.5 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/cards/` (entry `src/cards/index.js`), `src/i18n/` (entry `src/i18n/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.4.4 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.4.3 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.4.2 - 2026-11-20

### Fixes
- The status pill is placed from the card's first frame: it was measured before Home Assistant's `<ha-card>` had laid out its content (0 px wide), so for a frame it showed on the wrong line (under the title, or beside it when it belongs under it), sometimes changing the card's height, before jumping to its place. It is now fitted once the card is drawn.
- The frosted expand / collapse button of the illustrated header keeps its blur on Safari before 18 (WebKit prefix).
- Closing a train's popup no longer throws when the train's key holds a quote or a backslash (the selector that gives the focus back to its row is escaped).
- Visual editor: the entity picker also lists the sensors the card recognises by their attributes only (template, REST), not only those of a supported integration; the configured entities stay listed.
- The card's update check no longer walks every entity of Home Assistant at each state change for Trafikverket and Swiss public transport boards (the device's sensors are memoised on the entity registry).

### Performance
- The status pill is measured again only when the card changed (or its width), no longer on every Home Assistant update.

### Maintenance
- Tests: the coverage of the card sources is now measured (`node --test --experimental-test-coverage`).

## 1.4.1 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 1.4.0 - 2026-11-17

### Features
- **Status pill in the header** of both cards, full and mini, compact and unfolded, illustrated or classic: a coloured dot and a short status right after the title, in the colour of the header icon, which now follows the status too — **On time** (green), **Delays** (orange) or **Disruption** (red, a cancelled train) among the trains listed, **Scheduled** (grey, trains known from the timetable only) or **No trains**. It stays on the title row only while the title stays whole and the pill keeps its whole label beside it (measured by the card in every language, no fixed width threshold); otherwise it goes to its own line under the statistics, kept to one line, and shows only its dot when even that does not fit the banner, and at 200 px or less, the label kept in its tooltip and for screen readers. The pill uses the banner's frosted style. New texts translated into every language.
- **Mini card**: the next train's status pill now sits right after its time, and the header icon takes its colour; when the time row lacks room for its whole label, the pill takes the last row, « in 8 min » the time row and the platform the start of the train's row. With no train to show, the station's name and the board's pill (« No trains ») take its place.
- **Mini card detail button** aligned with the other cards: 24 px round frosted button, 5 px from the banner's top right corner (was 28 px, 6 px), in the unfolded view too; without the illustration it sits in the header's top right corner instead of the middle of the title row.
- With both tabs shown, the header statistics no longer repeat the board's name (« Departures »), already shown by the active tab right under the header; a statistic too long for a narrow header ends with an ellipsis instead of running under the scenery.

### Fixes
- **Night picture with a dark theme by day**: with `illustration_theme: auto` (the default), the night picture now shows when the sun is below the horizon **or** Home Assistant uses a dark theme, like the other cards; a dark dashboard by day used to keep the day sky. `day` and `night` still force it.

### Maintenance
- README: the departure, arrival and mini card animations now have a dark twin (`*-dark.gif`), in a new Animations section; with `illustration_theme: auto` the dark captures show the night picture.

## 1.3.1 - 2026-11-17

### Fixes
- **Uniform header height**: the illustrated header is now 90 px high on both cards (was 112 px on the full card and 100 px on the mini card), the same height as the other illustrated cards, so that headers line up on a dashboard.
- **Track across the whole card**: the rail, sleepers and ballast now run under the full width of the header, edge to edge, instead of stopping under the station, as a 10 px strip (rail, sleepers, ballast) of the same thickness as the ground strip of the other cards; the train still rides on the rail.

## 1.3.0 - 2026-11-15

### Features
- **Train number in the badge (Public Transport)**: the coloured badge now shows the run's own number (e.g. `8089`) rather than the line code (`401D`), using the `train_number` the Public Transport integration exposes; it falls back to the line code when no number is available. The line code stays in the row's accessible label.

## 1.2.2 - 2026-11-15

### Fixes
- **Line badge no longer shifts on hover in Safari**: the departure rows used a subgrid. Under WebKit, hovering a row mis-distributed the sibling rows' `1fr` track and pushed the line badge to the right. Each row now carries its own explicit columns, with the same alignment.

## 1.2.1 - 2026-11-15

### Fixes
- **HTML notices reduced to plain text**: SNCF/GTFS disruptions arrive as HTML (`<p>`, `&nbsp;`, entities) and were shown raw in the notice bar. Tags and entities are now stripped, and notices that differ only by their markup collapse into one.

## 1.2.0 - 2026-11-14

### Changes
- **Illustrated header aligned on the other ha-* cards** (and on the flight board card): the round tinted icon of 40 px at the left of the sky, the train icon inside and the brand badge at its bottom right, then the station name and the statistics beside it — instead of a small train icon beside the title. The mini card has the same 40 px icon, with the next train beside it (the station's name in the icon's tooltip). The text still stops where the station starts: nothing moves under it.

## 1.1.0 - 2026-11-14

### Features
- **Brand badge** on the header icon, as on the other multi-brand cards: the logo of the railway behind the detected integration — Deutsche Bahn (DB Infoscreen), National Rail (National Rail UK, National Rail Departure Times, UK Transport), NS (Nederlandse Spoorwegen), SNCF (Train Traveler), SBB (Swiss Transport, Swiss public transport), Trafikverket (Trafikverket Train, its emblem), Trenitalia (ViaggiaTreno, its symbol), SNCB / NMBS (NMBS) — and the Public Transport integration's icon, on a white tile readable in both themes; beside the train icon of the title on the illustrated header, on the round icon of the classic header. The logos are embedded in the bundle; a wide logotype gets a `-mark.svg` emblem for the small badge, and a brand without a logo file gets no badge.
- `brand` (YAML only) picks another bundled logo, e.g. `obb` for a DB Infoscreen station on the ÖBB backend.
- README: the supported railways' logos under the project's icon, and in the Supported integrations table. The wide logotypes of Trafikverket and Trenitalia on a white tile, readable in dark themes; several logos from Simple Icons (CC0), in each brand's colour.

## 1.0.0 - 2026-11-14

First release ([#1](https://github.com/juju35/ha-train-board-card/issues/1)).

### Features
- **Train Board Card** (`custom:train-board-card`): the departures and arrivals board of a railway station — scheduled time, train type pill coloured by family, destination (« from » the origin for arrivals), train number, platform (orange when it changed) and status: on time, « +12 min », boarding, arrived, delayed, cancelled.
- **Animated header**: an original SVG station (hills, building with its canopy, arched windows and a clock whose hand turns, catenary, platform, track) and a generic train that waits at the platform then leaves (Departures) or comes in and stops (Arrivals); the animation starts over when the tab changes, and nothing moves under the title and the statistics (« Departures · 18 trains · 89 % on time »).
- **Night picture**: dark sky with stars and the moon, lit windows and platform lamps, the train's headlight; `illustration_theme: auto | day | night` (auto follows `sun.sun`, else the dark theme), `illustration: false` for a classic header. The « reduce motion » setting keeps the train at the platform.
- **Departures / Arrivals tabs**, the arrivals from a second sensor (`arrival_entity`); options `default_tab`, `show_departures`, `show_arrivals`. Columns and tabs an integration does not provide are not shown.
- **Train details** popup at the top of the card: scheduled and expected times, platform and its change, operator, calling points, disruption messages; closed by a click elsewhere, Escape or leaving the page. **Station notices** above the board.
- Options `max_trains`, `show_platform`, `show_train_number`, `show_via`, `show_messages`, `platforms` and `train_types` filters, `hide_cancelled`, `train_type_colors` (YAML only).
- **Train Board Mini Card** (`custom:train-board-mini-card`): the banner with the next train on its sky (time, « in 8 min », type, destination, platform, status) and a detail button that unfolds the full board; a click elsewhere folds it back.
- **Twelve integrations**, detected from the entity or forced with `integration`: DB Infoscreen, National Rail UK (jfparis), National Rail Departure Times (crismc), Swiss Transport (prusuino), Public Transport (juju35), Train Traveler, and the built-in Nederlandse Spoorwegen, Trafikverket Train, Swiss public transport, ViaggiaTreno, NMBS / SNCB and UK Transport.
- Local times of the integrations read in Home Assistant's time zone; clock times in the profile's 12 / 24 h setting.
- Visual editors for both cards (the mini card's has the unfolded view's options too), minimal YAML.
- 22 languages, English in the bundle and each other language in its own file loaded on demand.
