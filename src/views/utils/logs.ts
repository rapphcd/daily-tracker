import {CustomTracker, DailyLog} from "../../types";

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

