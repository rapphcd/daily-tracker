# Daily Tracker v1.2.5

Habit tracking and daily statistics directly in Obsidian.
## Overview
Daily Tracker is an Obsidian plugin for tracking habits, productivity, mood, and energy. Record your day in the sidebar, review past logs in the calendar, and explore trends in the statistics view or monthly and yearly recaps. Daily logs are saved automatically in the plugin's vault data.

## Features

- **Right sidebar view** openable from the ribbon menu, the command palette (or from the status bar if you enable it) for quick daily logging.
- **Habit tracking** with up to 5 active habits, optional streaks, habit archiving and frequencies.
- **Custom trackers** for checkboxes, numbers, durations, ratings, and text. Streaks and custom frequencies, defined by either weekdays or interval.
- **Pomodoro timer** to help focus during your work, controllable in status bar, main view or commands. You can also enable sounds that plays when you enter focus or pause.
- **Daily progress** in Obsidian's status bar based on completed habits and goals from Check, Number, Duration, and Text trackers. The completion calendar uses the same score.
- **Time logging** for work and sleep. Log 0–24 hours of work, with 30-minute steps using the buttons. Set a bedtime and wake-up time to calculate sleep duration, including across midnight.
- **Mood and energy** on separate 1–5 scales.
- **Daily summaries** up to 400 characters with an optional day tag (Study, Work, Rest, or Holiday). There is also a button to open daily note for selected day.
- **Interactive calendar** with heatmap modes for completion, mood, sleep, and energy. Underlined dates have a saved log.
- **Statistics view** with sleep and work averages, mood distribution, and a habit radar chart based on up to 30 logged days. The radar requires data for at least 3 habits. The sleep and work comparison, mood trend, sleep versus mood scatter plot, and daily time breakdowns use up to 7 logged days.
- **Monthly and yearly Wrapped recaps** with tracked days, total work time, average sleep, mood, energy, and work time, plus the most completed habit and a count for the more frequent of the Study and Work tags.
- **Markdown widgets** for embedding individual charts and mood statistics in notes.
- **Midnight rollover** automatically selects and initializes the new day's log while the tracking view is open.

## Installation

Daily Tracker 1.1.1 requires Obsidian 1.14.4 or later. If Daily Tracker appears in **Settings → Community plugins → Browse**, install and enable it there.

### Build from source

1. Clone this repository into your Obsidian vault's plugin directory: `<VaultFolder>/.obsidian/plugins/daily-tracker`.
2. Open a terminal in the cloned folder.
3. Install the dependencies.
   ```bash
   npm install
   ```
4. Build the plugin.
   ```bash
   npm run build
   ```
   *(Alternatively, run `npm run dev` to start the compiler in watch/development mode).*
5. Open Obsidian, go to **Settings → Community plugins**, refresh the list, and toggle on **Daily Tracker**.

## How to use ?

- **Open the tracking view.** Click the calendar ribbon icon or run `Daily Tracker: Open tracking view` from the command palette (`Ctrl/Cmd + P`).
- **Log your day.** Add a note and an optional tag in **Summary**, rate your mood and energy, check off habits, fill in custom trackers, and enter your sleep and work times.
- **Switch dates.** Use the arrows to change months and the score menu to change the heatmap. Click an underlined date to open its log, or double-click a past date to create a missing log.
- **Open statistics.** Use **Open statistics** in the tracking view, click the chart ribbon icon, or run `Daily Tracker: Show statistics`.
- **Review a recap.** Click **Open wrapped**, select **Months** or **Years**, then use the arrows to choose the period.
- **Configure your trackers.** Go to **Settings → Daily Tracker** to manage habits and create custom trackers.

### Embed statistics in a note

Put a widget identifier on its own line inside a plain fenced code block, then open the note in Reading view.

```
daily-tracker:mood_evolution
```

| Identifier | Widget |
| --- | --- |
| `daily-tracker:mood_evolution` | Mood trend |
| `daily-tracker:mood_percents` | Mood distribution |
| `daily-tracker:sleep_vs` | Sleep versus mood |
| `daily-tracker:sleep_work` | Sleep and work hours |
| `daily-tracker:habits` | Habit completion radar |
| `daily-tracker:days_composition` | Daily time breakdowns |

## Settings

- **Habit streaks** turns streak indicators on or off.
- **Create a habit.** Enter a name and click **Add**. You can have up to 5 active habits.
- **Archive, restore, or delete habits.** Archiving hides a habit from the tracking view and habit radar while keeping its past log entries. You can restore an archived habit when you have an active slot available.
- **Create or delete custom trackers.** Under **Custom trackers**, click **+**, choose a unique name, a color, and a type, then click **Create tracker**. Use the trash icon to remove a tracker from the configuration.

| Tracker type | Configuration |
| --- | --- |
| **Check** | Checkbox. Checking it completes the goal. |
| **Number** | Numeric goal, default value, and unit. The buttons step by 1. |
| **Duration** | Numeric goal, default value, unit, and a configurable increment. |
| **Rate** | Slider from 1 to 5 with a configurable default rating. |
| **Text** | Character-count goal. The input accepts up to 400 characters. |

## Tech Stack
- **TypeScript:** Typed safety and syntax checking.
- **React (v18.x) / React DOM:** Tracking and statistics interfaces.
- **Recharts (v3.x):** Responsive data visualization.
- **esbuild:** Fast bundler and development server script.

## Dependencies
- `react` (^18.3.1)
- `react-dom` (^18.3.1)
- `recharts` (^3.8.1)
- `obsidian-daily-notes-interface` (^0.9.5)
- `obsidian` (1.14.4, devDependency)
- `esbuild` (0.25.5, devDependency)
- `typescript` (^5.8.3, devDependency)

---
[@rapphcd](https://github.com/rapphcd)
