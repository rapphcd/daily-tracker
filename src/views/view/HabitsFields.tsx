import {useTracking} from "../TrackingContext";
import {getStreakForHabit} from "../utils/streaks";
import {Frequency} from "../../types";

function HabitsFields() {
	const {selectedLog, saveTodayLog, plugin, logs} = useTracking();
	if (selectedLog == undefined) return <div></div>;

	return (
		<div className={"daily-tracker-recap-subcard"}>
			<h3 className="daily-tracker-field-heading">Habits</h3>
			<div className="daily-tracker-habits">
				{Object.keys(selectedLog.habits).filter((h) => !plugin.settings.archivedHabits.includes(h) && selectedLog.habits[h] != undefined).map((habit) => {
					let streak = 0;

					if (plugin.settings.streaks) {
						const freq : Frequency = typeof selectedLog.habits[habit] == "boolean" ? { type: "weekdays", days: [1,2,3,4,5,6,7], interval: undefined } : selectedLog.habits[habit]?.frequency
						streak = getStreakForHabit(logs, habit, freq);
					}

					let checked = typeof selectedLog.habits[habit] == "boolean" ?  selectedLog.habits[habit] :  (selectedLog.habits[habit]?.completed || false)

					return (
						<div key={habit} className="daily-tracker-habit" style={{
							display: "flex",
							width: "100%"
						}}>
							<input
								id={habit}
								name={habit}
								type="checkbox"
								checked={typeof selectedLog.habits[habit] == "boolean" ? selectedLog.habits[habit] : selectedLog.habits[habit]?.completed}
								onChange={(e) => {
									if (selectedLog.habits[habit] == undefined) return;
									saveTodayLog({
										...selectedLog,
										habits: {
											...selectedLog.habits,
											[habit]: typeof selectedLog.habits[habit] == "boolean" ? e.target.checked : {...selectedLog.habits[habit], completed: e.target.checked}
										}
									});
								}}
							/>
							<label htmlFor={habit} className={"truncate"} style={{
								minWidth: "0",
								display: "block"
							}}>
								{streak > 0 && `${streak}${checked ? '🔥 ' : '⌛️ '}`}{habit.charAt(0).toUpperCase() + habit.slice(1)}
							</label>
						</div>
					);
				})}
			</div>
		</div>
	)
}

export default HabitsFields;
