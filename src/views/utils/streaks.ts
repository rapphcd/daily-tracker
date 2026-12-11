import {Frequency, Logs} from "../../types";

export const getStreakForHabit = (logs : Logs, habitId : string) => {
	let streak = 0;
	const date = new Date();

	const today = logs[date.toLocaleDateString("fr-CA")];

	if (!today?.habits[habitId]) {
		date.setDate(date.getDate() - 1);
	}

	while (true) {
		const data = logs[date.toLocaleDateString("fr-CA")];

		if (!data?.habits[habitId]) break;

		streak += 1;
		date.setDate(date.getDate() - 1);
	}

	return streak-1;
}

export const getStreakForTracker = (logs : Logs, trackerName : string, frequency: Frequency) => {
	let streak = 0;
	const date = new Date();

	const today = logs[date.toLocaleDateString("fr-CA")];

	if (!today?.customTrackers.find((t) => t.name == trackerName)) {
		date.setDate(date.getDate() - 1);
	}

	while (true) {
		const data = logs[date.toLocaleDateString("fr-CA")];

		if(!data) break;

		const day = date.getDay();
		let trackerToday = frequency?.type == 'weekdays' && (frequency.days || []).includes(day as 1 | 2 | 3 | 4 | 5 | 6 | 7);

		if(!trackerToday){
			date.setDate(date.getDate() - 1);
			continue;
		}

		const tracker = data?.customTrackers.find((t) => t.name == trackerName);

		if (!tracker) break;
		if(tracker.tracker.type == "text" && tracker.tracker.value.length != tracker.tracker.goal) break;
		if (tracker.tracker.value != tracker.tracker.goal) break;

		streak += 1;
		date.setDate(date.getDate() - 1);
	}

	return streak-1;
}
