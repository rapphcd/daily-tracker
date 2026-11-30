import {Logs} from "../../types";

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
