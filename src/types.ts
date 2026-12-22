export type Tag = "" | "study" | "work" | "rest" | "holiday"

export type DailyLog = {
	date: string;
	tag: Tag |undefined;
	summary: string;
	habits: Record<string, Habit | boolean>;
	workTime: number;
	sleep: {
		time: number,
		start: string,
		end: string
	} | undefined;
	mood: 1 | 2 | 3 | 4 | 5 | undefined;
	energy: 1 | 2 | 3 | 4 | 5 | undefined;
	customTrackers: CustomTracker[]
}

export type Logs = Record<string, DailyLog>

export type Habit = {
	name: string,
	frequency: Frequency,
	completed: boolean
}

export type MonthNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

export type CustomTrackerType = "text" | "duration" | "number" | "rate" | "check";

export type DayNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7

export type Frequency = { type: "weekdays" | "interval", days: DayNumber[] | undefined, interval: { interval: number, lastDate: string, nextDate: string} | undefined  } | undefined

export type CustomTracker = {
	name: string,
	frequency: Frequency,
	color: string,
	tracker: DurationTracker | TextTracker | NumberTracker | CheckTracker | RateTracker
}

export type DurationTracker = {
	type: "duration",
	goal: number,
	value: number,
	unit: string,
	step: number
}

export type TextTracker = {
	type: "text",
	goal: number,
	value: string
}

export type NumberTracker = {
	type: "number"
	goal: number,
	value: number,
	unit: string,
	step: 1
}

export type CheckTracker = {
	type: "check"
	goal: boolean,
	value: boolean
}

export type RateTracker = {
	type: "rate",
	goal: number,
	value: number
}

export type Pomodoro = {
	status: null | "focus" | "short_pause" | "long_pause",
	paused: boolean
	timeLeft: number,
	long_pause_in: number,
	interval: number
}

export type PomodoroSettings = {
	focus: number,
	short_pause: number,
	long_pause: number,
	sounds: boolean
}

export type GlobalRecap = {
	trackedDays: number,
	avgMood: number,
	avgSleep: number,
	avgWork: number,
	avgEnergy: number,
	studyDays: number,
	workDays: number,
	totalWork: number,
	bestHabit: string,
	timesOfBestHab: number
}

declare module "obsidian" {
	interface Workspace {
		on(name: "daily-tracker:habits-updated", callback: () => void, ctx?: null): import("obsidian").EventRef;
		trigger(name: "daily-tracker:habits-updated"): void;
	}
}
