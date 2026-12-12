import {Frequency, Logs} from "../../types";

export const getStreakForHabit = (logs : Logs, habitName : string, frequency: Frequency) => {
	if(!frequency) return 0;

	let streak = 0;
	const date = new Date();

	const today = logs[date.toLocaleDateString("fr-CA")];

	if (!today?.habits[habitName]) {
		date.setDate(date.getDate() - 1);
	}

	let lastDate = frequency.interval?.lastDate;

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
			const d = new Date();
			d.setDate((new Date(lastDate || date).getDate() - (frequency.interval?.interval || 1) ))
			lastDate = d.toLocaleDateString("fr-CA");
		}
		date.setDate(date.getDate() - 1);
	}

	return streak-1;
}

export const getStreakForTracker = (logs : Logs, trackerName : string, frequency: Frequency) => {
	if(!frequency) return 0;

	let streak = 0;
	const date = new Date();

	const today = logs[date.toLocaleDateString("fr-CA")];

	if (!today?.customTrackers.find((t) => t.name == trackerName)) {
		date.setDate(date.getDate() - 1);
	}

	let lastDate = frequency.interval?.lastDate;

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
		if(tracker.tracker.type == "text" && tracker.tracker.value.length != tracker.tracker.goal) break;
		if (tracker.tracker.value != tracker.tracker.goal) break;

		streak += 1;
		if(frequency.type == "interval"){
			const d = new Date();
			d.setDate((new Date(lastDate || date).getDate() - (frequency.interval?.interval || 1) ))
			lastDate = d.toLocaleDateString("fr-CA");
		}
		date.setDate(date.getDate() - 1);
	}

	return streak-1;
}
