export type Tag = "" | "study" | "work" | "rest" | "holiday"

export type DailyLog = {
	date: string;
	tag: Tag |undefined;
	summary: string;
	habits: Record<string, boolean>;
	workTime: number;
	sleep: {
		time: number,
		start: string,
		end: string
	} | undefined;
	mood: 1 | 2 | 3 | 4 | 5 | undefined;
	energy: 1 | 2 | 3 | 4 | 5 | undefined;
	customTrackers: CustomTracker[],
	yearRecaps: Record<number, GlobalRecap>,
	monthRecaps: Record<number, GlobalRecap>
}

export type Logs = Record<string, DailyLog>

export type CustomTrackerType = "text" | "duration" | "number" | "rate" | "check";

export type CustomTracker = {
	name: string,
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

export type GlobalRecap = {
	trackedDays: number,
	avgMood: number,
	avgSleep: number,
	avgWork: number,
	avgEnergy: number,
	totalWork: number,
	bestHabit: string
}

declare module "obsidian" {
	interface Workspace {
		on(name: "daily-tracker:habits-updated", callback: () => void, ctx?: null): import("obsidian").EventRef;
		trigger(name: "daily-tracker:habits-updated"): void;
	}
}
