import {useTracking} from "../TrackingContext";
import {getStreakForHabit} from "../utils/streaks";


function HabitsFields() {
	const {selectedLog, saveTodayLog, plugin, logs} = useTracking();

	if (selectedLog == undefined) return <div></div>;

	return (
		<div>
			<h3 className="daily-tracker-field-heading">Habits</h3>
			<div className="daily-tracker-habits">
				{Object.keys(selectedLog.habits).filter((h) => !plugin.settings.archivedHabits.includes(h) && selectedLog.habits[h] != undefined).map((habit) => {
					const streak = getStreakForHabit(logs, habit);

					return (
						<div key={habit} className="daily-tracker-habit">
							<input
								id={habit}
								name={habit}
								type="checkbox"
								defaultChecked={selectedLog.habits[habit]}
								onChange={(e) => {
									if (selectedLog.habits[habit] == undefined) return;
									saveTodayLog({
										...selectedLog,
										habits: {
											...selectedLog.habits,
											[habit]: e.target.checked
										}
									});
								}}
							/>
							<label htmlFor={habit}>
								{habit.charAt(0).toUpperCase() + habit.slice(1)}
								{streak > 0 && ` 🔥${streak}`}
							</label>
						</div>
					);
				})}
			</div>
		</div>
	)
}

export default HabitsFields;
