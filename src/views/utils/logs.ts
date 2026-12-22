import {CustomTracker, DailyLog, GlobalRecap, Habit, Logs, MonthNumber} from "../../types";
import DailyTracker from "../../main";
import {normalizedHabits} from "./settings";

const monthEnd = {
	1: 31,
	2: 29,
	3: 31,
	4: 30,
	5: 31,
	6: 30,
	7: 31,
	8: 31,
	9: 30,
	10: 31,
	11: 30,
	12: 31,
}

const priorities = {
	check: 1,
	number: 2,
	duration: 3,
	text: 4,
	rate: 5,
}

export const weekdays: { id: 1 | 2 | 3 | 4 | 5 | 6 | 7, name: string}[] = [
	{ id: 1, name: "Monday" },
	{ id: 2, name: "Tuesday" },
	{ id: 3, name: "Wednesday" },
	{ id: 4, name: "Thursday" },
	{ id: 5, name: "Friday" },
	{ id: 6, name: "Saturday" },
	{ id: 7, name: "Sunday" }
]

export const defaultLog = (date: string, hab: Record<string, Habit>, trackers : CustomTracker[]) : DailyLog => (
	{habits: hab, tag: "", sleep: {time: 0, start: "", end: ""}, summary: "", workTime: 0, date: date, mood: 3, energy: 3, customTrackers: trackers}
)

export const buildHabits = (settingsHabits : Habit[] | string[], archived : string[], previous : Record<string, Habit | boolean> = {}, date : string = new Date().toLocaleDateString("fr-CA"), plugin : DailyTracker) : Record<string, Habit> => {
	let builtHabits :  Record<string, Habit> = {};
	const habits = normalizedHabits(settingsHabits);

	let day = new Date(date).getDay();
	if (day == 0){
		day = 7
	}

	for(let habit of habits){
		if(archived.includes(habit.name)) continue;

		let previousHabit = previous[habit.name]

		let habitToday = habit.frequency?.type == 'weekdays' && (habit.frequency.days || []).includes(day as 1 | 2 | 3 | 4 | 5 | 6 | 7);

		if(habit.frequency?.type == "interval" && habit.frequency.interval != undefined && (habit.frequency.interval.nextDate <= date || habit.frequency.interval.lastDate == date)){
			habitToday = true;
			if(habit.frequency.interval.nextDate <= date){
				habit.frequency.interval.lastDate = date;

				const nextDate = new Date(habit.frequency.interval.nextDate);
				while (nextDate.toLocaleDateString("fr-CA") <= date){
					nextDate.setDate(nextDate.getDate() + habit.frequency.interval.interval)
				}

				habit.frequency.interval.nextDate = nextDate.toLocaleDateString("fr-CA");
				plugin.settings.habits = [...normalizedHabits(plugin.settings.habits).filter((h) => h.name != habit.name), habit]
			}
		}

		if(habit.frequency != undefined && !habitToday) continue;

		if(previousHabit){
			if(typeof previousHabit == "boolean"){
				builtHabits[habit.name] = { name: habit.name, frequency: habit.frequency, completed: previousHabit}
			} else {
				builtHabits[habit.name] = previousHabit
			}
		} else {
			builtHabits[habit.name] = habit
		}
	}

	return builtHabits;
}

export const buildTrackers = (trackers : CustomTracker[], previous : CustomTracker[] = [], date : string = new Date().toLocaleDateString("fr-CA"), plugin : DailyTracker ) : CustomTracker[] => {
	const builtTrackers : CustomTracker[] = [];

	let day = new Date(date).getDay();
	if (day == 0){
		day = 7;
	}

	for( let tracker of trackers){
		const previousTracker = previous.find((t) => t.name == tracker.name);

		let trackerToday = tracker.frequency?.type == 'weekdays' && (tracker.frequency.days || []).includes(day as 1 | 2 | 3 | 4 | 5 | 6 | 7);

		if(tracker.frequency?.type == "interval" && tracker.frequency.interval != undefined && (tracker.frequency.interval.nextDate <= date || tracker.frequency.interval.lastDate == date)){
			trackerToday = true;
			if(tracker.frequency.interval.nextDate <= date){
				tracker.frequency.interval.lastDate = date;

				const nextDate = new Date(tracker.frequency.interval.nextDate);
				while (nextDate.toLocaleDateString("fr-CA") <= date){
					nextDate.setDate(nextDate.getDate() + tracker.frequency.interval.interval)
				}

				tracker.frequency.interval.nextDate = nextDate.toLocaleDateString("fr-CA");
				plugin.settings.customTrackers = [...plugin.settings.customTrackers.filter((t) => t.name != tracker.name), tracker]
			}
		}

		if(tracker.frequency != undefined && !trackerToday) continue;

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

	const completedHabits = activeHabits.map((hab) => (typeof selectedLog.habits[hab] == "boolean" ? selectedLog.habits[hab] : selectedLog.habits[hab]?.completed) ? 1 : 0).filter((hab) => hab == 1);

	if(selectedLog.customTrackers){
		completedTrackers = selectedLog.customTrackers.filter((t) => {
			if(t.tracker.type == "number" || t.tracker.type == "duration" || t.tracker.type == "check") return t.tracker.value >= t.tracker.goal;
			if(t.tracker.type == "rate") return false;
			return t.tracker.value.length >= t.tracker.goal;
		})
		trackerNumber = selectedLog.customTrackers.filter((t) => t.tracker.type != "rate").length;
	}

	const value = completedHabits.length + completedTrackers.length
	const max = activeHabits.length + trackerNumber

	return [value, max]
}

export const secondsToMinutes = (seconds: number) => {
	let minutes = Math.floor(seconds / 60);
	let secs= (seconds - (minutes * 60)).toString();

	return `${minutes}:${secs.length == 1 ? "0" : ""}${secs}`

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

export const buildRecap = (type: "months" | "years", month: number, year: number, logs: Logs) : GlobalRecap => {
	let startDate = type == "months" ? `${year}-${month}-01` : `${year}-01-01`
	let endDate = type == "months" ? `${year}-${month}-${monthEnd[month as MonthNumber]}` : `${year}-12-31`

	const logsInRange = Object.keys(logs).filter((k) => new Date(k) >= new Date(startDate) &&  new Date(k) <= new Date(endDate)).map((k) => logs[k]);

	let trackedDays = 0;
	let totalMood = 0;
	let nbMood = 0;
	let totalSleep = 0;
	let nbSleep = 0;
	let totalWork = 0;
	let totalEnergy = 0;
	let nbEnergy = 0;
	let habits : Record<string, number> = {}

	let studyDays = 0;
	let workDays = 0;

	for(const log of logsInRange){
		if(!log) continue;
		trackedDays+=1
		totalWork+=log.workTime

		if(log.mood){
			totalMood+=log.mood
			nbMood+=1
		}

		if(log.energy){
			totalEnergy+=log.energy
			nbEnergy+=1
		}

		if(log.sleep){
			totalSleep+=log.sleep.time
			nbSleep+=1
		}

		if(log.tag && log.tag == "study"){
			studyDays+=1
		}
		if(log.tag && log.tag == "work"){
			workDays+=1
		}

		for(let habit of Object.keys(log.habits)){
			const habitChecked = typeof log.habits[habit] == "boolean" && log.habits[habit] || typeof log.habits[habit] != "boolean" && log.habits[habit]?.completed
			if (!habitChecked) continue;

			const habrecord = habits[habit] || 0;
			habits[habit] = habrecord + 1
		}

		for(let tracker of log.customTrackers){
			if(tracker.tracker.type == "rate") continue;
			if(tracker.tracker.type == "text" && tracker.tracker.value.length < tracker.tracker.goal) continue;
			if(tracker.tracker.type != "text" && tracker.tracker.value != tracker.tracker.goal) continue;
			const trackRecord = habits[tracker.name] || 0;
			habits[tracker.name] = trackRecord + 1
		}
	}

	let maxHab = 0;
	let bestHab = "";
	for(let hab of Object.keys(habits)){
		const habNumber = habits[hab];
		if(habNumber && habNumber > maxHab){
			maxHab = habNumber;
			bestHab = hab;
		}
	}

	return {
		trackedDays: trackedDays,
		avgMood: Math.floor(totalMood/nbMood) || 0,
		avgSleep: Math.floor((totalSleep/nbSleep) / 60) || 0,
		avgWork: Math.floor(totalWork/trackedDays) || 0,
		avgEnergy: Math.floor(totalEnergy/nbEnergy) || 0,
		studyDays: studyDays || 0,
		workDays: workDays || 0,
		totalWork: Math.floor(totalWork) || 0,
		bestHabit: bestHab,
		timesOfBestHab: habits[bestHab] || 0
	}
}
