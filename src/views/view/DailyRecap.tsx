import {ChangeEvent, useEffect, useState} from "react";
import {useTracking} from "../TrackingContext";
import StatsModal from "../StatsModal";
import {getStreakForHabit} from "../utils/streaks";
import SleepFields from "./SleepFields";

function DailyRecap() {
	const {saveTodayLog, selectedLog, app, plugin, logs} = useTracking();

	const [sleepStart, setSleepStart] = useState(selectedLog?.sleep ? selectedLog?.sleep.start || "" : "");
	const [sleepEnd, setSleepEnd] = useState(selectedLog?.sleep ? selectedLog?.sleep.end || "" : "");

	const handleWorkTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
		if (selectedLog == undefined) return;
		let valeur = e.target.value;
		let num = 0;

		if (valeur != "") {
			e.target.value = "0";
			num = parseFloat(valeur);
		}

		if (num <= 0) {
			e.target.value = "0";
			num = 0
		} else if (num > 24) {
			e.target.value = "24"
			num = 24
		}

		saveTodayLog({
			...selectedLog,
			workTime: num
		});
	}

	useEffect(() => {
		const getMinutesTime = (time: string) => {
			const mins = time.split(":")[1] || "0";
			const hours = time.split(":")[0] || "0";

			return parseInt(hours) * 60 + parseInt(mins);
		}
		const updateSleepTime = () => {
			if (selectedLog == undefined || sleepStart == "" || sleepEnd == "") {
				if(selectedLog != undefined){
					saveTodayLog({
						...selectedLog,
						sleep: {
							start: sleepStart ?? "",
							end: sleepEnd ?? "",
							time: 0
						}
					});
				}
				return
			}
			const sleepStartMin = getMinutesTime(sleepStart);
			const sleepEndMin = getMinutesTime(sleepEnd);

			let timeGap = sleepEndMin - sleepStartMin;

			if (timeGap < 0) timeGap += 24 * 60;

			saveTodayLog({
				...selectedLog,
				sleep: {
					start: sleepStart,
					end: sleepEnd,
					time: timeGap
				}
			});
		}
		updateSleepTime()
	}, [sleepStart, sleepEnd]);

	useEffect(() => {
		if (selectedLog?.sleep) {
			setSleepEnd(selectedLog.sleep.end);
			setSleepStart(selectedLog.sleep.start)
		}
	}, [selectedLog]);

	return (
		<div className="daily-tracker-recap">
			{selectedLog != undefined && (
				<div key={selectedLog.date}>
					<h2 className="daily-tracker-recap-date">{new Date(selectedLog.date).toLocaleDateString()}</h2>
					<div>
						<h3 className="daily-tracker-field-heading">Summary</h3>
						<textarea
							className="daily-tracker-summary"
							name="summary"
							id="summary"
							rows={4}
							maxLength={400}
							defaultValue={selectedLog.summary}
							onChange={(e) => {
								saveTodayLog({
									...selectedLog,
									summary: e.target.value
								});
							}}
						/>
					</div>
					{selectedLog.mood != undefined && (
						<div>
							<h3 className="daily-tracker-field-heading">Mood</h3>
							<input
								className="daily-tracker-mood"
								style={{
									width: "100%"
								}}
								type="range"
								name="note"
								id="note"
								min="1"
								max="5"
								list="values"
								defaultValue={selectedLog.mood}
								onChange={(e) => {
									const value = e.target.valueAsNumber;
									if (value > 5 || value < 1) return;
									type Mood = 1 | 2 | 3 | 4 | 5;
									const val = value as Mood;
									saveTodayLog({
										...selectedLog,
										mood: val
									});
								}}
							/>
							<div className="labels daily-tracker-mood-labels">
								<span>☹️</span>
								<span>😕</span>
								<span>😐</span>
								<span>😀</span>
								<span>😁</span>
							</div>
						</div>
					)}
					{Object.keys(selectedLog.habits).length > 0 && (
						<div>
							<h3 className="daily-tracker-field-heading">Habits</h3>
							<div className="daily-tracker-habits">
								{Object.keys(selectedLog.habits).filter((h) => selectedLog.habits[h] != undefined).map((habit) => {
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
					)}
					<div className="daily-tracker-durations">
						<div className="daily-tracker-work">
							<h3 className="daily-tracker-duration-heading">Work time</h3>
							<div className="daily-tracker-work-controls">
								<button onClick={() => {
									if (selectedLog == undefined) return;
									if (selectedLog.workTime - 0.5 < 0) return;

									saveTodayLog({
										...selectedLog,
										workTime: selectedLog.workTime - 0.5
									});
								}}>-</button>
								<input
									className="daily-tracker-work-input"
									type="number"
									name="worktime"
									id="worktime"
									min={0}
									step={0.5}
									max={24}
									value={selectedLog.workTime}
									onChange={handleWorkTimeChange}
								/>
								<button onClick={() => {
									if (selectedLog == undefined) return;
									if (selectedLog.workTime + 0.5 > 24) return;

									saveTodayLog({
										...selectedLog,
										workTime: selectedLog.workTime + 0.5
									});
								}}>+</button>
							</div>
						</div>
						{selectedLog.sleep != undefined && (
							<SleepFields
								start={sleepStart}
								end={sleepEnd}
								duration={selectedLog.sleep.time}
								onStartChange={setSleepStart}
								onEndChange={setSleepEnd}
							/>
						)}
					</div>
				</div>
			)}
			<button className="daily-tracker-open-stats" onClick={() => {
				new StatsModal(app, plugin).open();
			}}>Open statistics</button>
		</div>
	);
}

export default DailyRecap;
