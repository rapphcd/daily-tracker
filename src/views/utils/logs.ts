import {CustomTracker, DailyLog} from "../../types";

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
