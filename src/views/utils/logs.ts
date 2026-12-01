import {CustomTracker, DailyLog} from "../../types";
import DailyTracker from "../../main";

const priorities = {
	check: 1,
	number: 2,
	duration: 3,
	text: 4,
	rate: 5,
}

export const defaultLog = (date: string, hab: Record<string, boolean>, trackers : CustomTracker[]) : DailyLog => (
	{habits: hab, tag: "", sleep: {time: 0, start: "", end: ""}, summary: "", workTime: 0, date: date, mood: 3, energy: 3, customTrackers: trackers}
)

export const buildHabits = (habits : string[], archived : string[], previous : Record<string, boolean> = {}) : Record<string, boolean> => {
	const builtHabits : Record<string, boolean> = {};

	for( const habit of habits.filter((habit) => !archived.includes(habit))){
		builtHabits[habit] = previous[habit] ?? false
	}

	return builtHabits
}

export const buildTrackers = (trackers : CustomTracker[], previous : CustomTracker[] = []) : CustomTracker[] => {
	const builtTrackers : CustomTracker[] = [];

	for( const tracker of trackers){
		const previousTracker = previous.find((t) => t.name == tracker.name);
		if(previousTracker){
			builtTrackers.push(previousTracker)
		} else {

			builtTrackers.push(tracker)
		}
	}

	return builtTrackers
}


export const sortTrackers = (a : CustomTracker, b : CustomTracker) : -1 | 1 => {
	if(priorities[a.tracker.type] != priorities[b.tracker.type]) return priorities[a.tracker.type] < priorities[b.tracker.type] ? -1 : 1;
	return a.name < b.name ? -1 : 1
}

export const getProgressValues = (selectedLog : DailyLog, plugin : DailyTracker) : [number, number] => {
	const activeHabits = Object.keys(selectedLog.habits).filter((hab) => !plugin.settings.archivedHabits.includes(hab))

	let completedTrackers = [];
	let trackerNumber = 0;

	const completedHabits = activeHabits.map((hab) => selectedLog.habits[hab] ? 1 : 0).filter((hab) => hab == 1);

	if(selectedLog.customTrackers){
		completedTrackers = selectedLog.customTrackers.filter((t) => {
			if(t.tracker.type == "number" || t.tracker.type == "duration" || t.tracker.type == "check") return t.tracker.value >= t.tracker.goal;
			if(t.tracker.type == "rate") return false;
			return t.tracker.value.length >= t.tracker.goal;
		})
		trackerNumber = plugin.settings.customTrackers.filter((t) => t.tracker.type != "rate").length;
	}

	const value = completedHabits.length + completedTrackers.length
	const max = activeHabits.length + trackerNumber

	return [value, max]
}

export const getSleepCompletion = (selectedLog : DailyLog) : [number, number] => {
	let sleep = 0;

	if(selectedLog.sleep){
		sleep = (selectedLog.sleep.time / 60)
	}
	return [sleep, 12]
}

export const getValueCompletion = (selectedLog : DailyLog, key : "mood" | "energy") : [number, number] => {
	let val = 0;

	if(selectedLog[key]){
		val = selectedLog[key]
	}
	return [val, 5]
}
