import DailyTracker from "../../main";
import {useEffect, useState} from "react";
import {
	DayNumber,
	Frequency, Habit,
} from "../../types";
import {Modal} from "obsidian";
import {weekdays} from "../utils/logs";
import {normalizedHabits} from "../utils/settings";

interface Props {
	plugin: DailyTracker,
	modal: Modal
}

function CreateHabitForm({ plugin, modal }: Props) {
	const [draftHabit, setDraftHabit] = useState<Habit>({name: "", completed: false, frequency: undefined});
	const [frequencyType, setFrequencyType] = useState<"interval" | "weekdays">("weekdays");


	useEffect(() => {
		const updateFrequencyType = () => {
			if(frequencyType == "weekdays"){
				setDraftHabit((p) => ({...p, frequency: { type: "weekdays", days: [] as DayNumber[] } as Frequency}));
			} else {
				setDraftHabit((p) => ({...p, frequency: { type: "interval", interval: { interval: 1, lastDate: "", nextDate: new Date().toLocaleDateString("fr-CA") } } as Frequency}));
			}
		}

		updateFrequencyType()
	}, [frequencyType])

	return (
		<div>
			<form style={{
				display: "flex",
				flexDirection: "column",
				gap: "1rem"
			}} onSubmit={(e) => {
				e.preventDefault();
				if(draftHabit.name == "" || normalizedHabits(plugin.settings.habits).map((t) => t.name).includes(draftHabit.name)) return;

				plugin.settings.habits = [...normalizedHabits(plugin.settings.habits), draftHabit];

				void plugin.saveSettings().then(() => {
					modal.close();
				})
			}}>
				<h1 style={{
					textAlign: "center",
					margin: 0
				}}>Create new habit</h1>
				<div style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "start",
					gap: "1rem"
				}}>
					<div className={"daily-tracker-custom-trackers-form-element"} style={{
						alignItems: "start"
					}}>
						<label htmlFor={"daily-tracker-custom-name"}>Name</label>
						<input id={'daily-tracker-custom-name'} type="text" value={draftHabit.name}
							   onChange={(e) => setDraftHabit((p) => ({...p, name: e.target.value}))}/>
					</div>
				</div>

				<div className={"daily-tracker-custom-trackers-form-element"} style={{
					alignItems: "start"
				}}>
					<label htmlFor={"daily-tracker-custom-type"}>Frequency type</label>
					<select id={"daily-tracker-custom-type"} value={frequencyType} onChange={(e) => {
						setFrequencyType(e.target.value as "weekdays" | "interval")
					}}>
						<option value={"weekdays"}>Weekdays</option>
						<option value={"interval"}>Interval</option>
					</select>
				</div>


				<div className={"daily-tracker-custom-trackers-form-element"} style={{
					alignItems: "start"
				}}>
					<label htmlFor={"daily-tracker-custom-text-length"}>Frequency</label>
					{
						frequencyType == "weekdays" ? (
							<div className={"daily-tracker-frequency-list"}>
								{
									weekdays.map((d) => {
										const isSelected = draftHabit.frequency?.days?.includes(d.id) || false;
										return (
											<label key={d.id} style={{
												position: "relative"
											}} className={isSelected ? "daily-tracker-frequency-label-selected" : undefined}>
												<span className={"daily-tracker-frequency-span"}>{d.name.charAt(0)}</span>
												<input id={`daily-tracker-${d.name}`} className={"daily-tracker-frequency-input"} type="checkbox" checked={isSelected} onChange={(e) => {
													setDraftHabit((p) => {
														let days = p.frequency?.days || []

														if(e.target.checked){
															if(!days.includes(d.id)){
																days.push(d.id)
															}
														} else {
															days = days.filter((day) => day != d.id)
														}

														return ({...p, frequency: { type: "weekdays", days: days} as Frequency})
													})
												}}/>
											</label>
										);
									})
								}
							</div>
						) : (
							<div className={"daily-tracker-custom-text-length"} style={{
								display: "flex",
								flexDirection: "row",
								gap: "1rem",
								alignItems: "center"
							}}>
								<label htmlFor={"ddaily-tracker-custom-text-length"}>Every</label>
								<input id={`daily-tracker-frequency-interval`} type="number" value={draftHabit.frequency?.interval?.interval || 1} step={1} min={1} onChange={(e) => {
									setDraftHabit((p) => ({...p, frequency: { type: "interval", interval: { interval: e.target.valueAsNumber || 1, lastDate: "", nextDate: new Date().toLocaleDateString("fr-CA") }} as Frequency}))
								}}/>
								<span>days</span>
							</div>
						)
					}
				</div>

				<button type="submit">Create habit</button>
			</form>
		</div>
	)
}

export default CreateHabitForm;
