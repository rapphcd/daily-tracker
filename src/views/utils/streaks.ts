import {Frequency, Logs} from "../../types";

export const getStreakForHabit = (logs : Logs, habitName : string, frequency: Frequency) => {
	if(!frequency) return 0;

	let streak = 0;
	const date = new Date();

	const todayKey = date.toLocaleDateString("fr-CA");
	const today = logs[todayKey];
	const todayHabit = today?.habits[habitName];

	let lastDate = frequency.interval?.lastDate;

	const completedToday = typeof todayHabit == "boolean" ? todayHabit : todayHabit?.completed == true;

	if (!completedToday) {
		if (frequency.type === "interval" && frequency.interval && lastDate === todayKey) {
			const prev = new Date(date);
			prev.setDate(prev.getDate() - frequency.interval.interval);
			lastDate = prev.toLocaleDateString("fr-CA");
		}

		date.setDate(date.getDate() - 1);
	}

	while (true) {
		const data = logs[date.toLocaleDateString("fr-CA")];

		let day = date.getDay();
		if (day == 0){
			day = 7;
		}

		let habitToday = false;
		if(frequency.type == "weekdays"){
			habitToday = (frequency.days || []).includes(day as 1 | 2 | 3 | 4 | 5 | 6 | 7);
		} else {
			habitToday = date.toLocaleDateString("fr-CA") == lastDate;
		}

		if(!habitToday){
			date.setDate(date.getDate() - 1);
			continue;
		}

		if(!data) break;

		const habit = data.habits[habitName];

		if (habit == undefined) break;
		if(typeof habit == "boolean" && !habit) break;
		if(typeof habit != "boolean" && !habit.completed) break;

		streak += 1;
		if(frequency.type == "interval"){
			const prev = new Date(date);
			prev.setDate(prev.getDate() - (frequency.interval?.interval || 1));
			lastDate = prev.toLocaleDateString("fr-CA");
		}
		date.setDate(date.getDate() - 1);
	}

	return streak-1;
}

export const getStreakForTracker = (logs : Logs, trackerName : string, frequency: Frequency) => {
	if(!frequency) return 0;
	let streak = 0;

	const date = new Date();
	const todayKey = date.toLocaleDateString("fr-CA");
	const today = logs[todayKey];

	let lastDate = frequency.interval?.lastDate;

	const todayTracker = today?.customTrackers.find((t) => t.name === trackerName);
	const todayCompleted = todayTracker ? todayTracker.tracker.type === "text" ? todayTracker.tracker.value.length >= todayTracker.tracker.goal : todayTracker.tracker.value >= todayTracker.tracker.goal : false;

	if (!todayCompleted) {
		if (frequency.type === "interval" && frequency.interval && lastDate === todayKey) {
			const prev = new Date(date);
			prev.setDate(prev.getDate() - frequency.interval.interval);
			lastDate = prev.toLocaleDateString("fr-CA");
		}

		date.setDate(date.getDate() - 1);
	}

	while (true) {
		const data = logs[date.toLocaleDateString("fr-CA")];

		let day = date.getDay();
		if (day == 0){
			day = 7;
		}

		let trackerToday = false;
		if(frequency.type == "weekdays"){
			trackerToday = (frequency.days || []).includes(day as 1 | 2 | 3 | 4 | 5 | 6 | 7);
		} else {
			trackerToday = date.toLocaleDateString("fr-CA") == lastDate;
		}

		if(!trackerToday){
			date.setDate(date.getDate() - 1);
			continue;
		}

		if(!data) break;

		const tracker = data?.customTrackers.find((t) => t.name == trackerName);

		if (!tracker) break;
		if(tracker.tracker.type == "text" && tracker.tracker.value.length < tracker.tracker.goal) break;
		if(tracker.tracker.type != "text" && tracker.tracker.value < tracker.tracker.goal) break;

		streak += 1;
		if(frequency.type == "interval"){
			const prev = new Date(date);
			prev.setDate(prev.getDate() - (frequency.interval?.interval || 1));
			lastDate = prev.toLocaleDateString("fr-CA");
		}
		date.setDate(date.getDate() - 1);
	}

	return streak-1;
}
