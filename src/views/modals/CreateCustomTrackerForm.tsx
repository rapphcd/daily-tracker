import DailyTracker from "../../main";
import {useEffect, useState} from "react";
import {
	CustomTrackerType,
	DayNumber,
	DurationTracker,
	Frequency,
	NumberTracker,
	RateTracker,
	TextTracker
} from "../../types";
import NumberForm from "./custom-trackers-form/NumberForm";
import {Modal} from "obsidian";
import {weekdays} from "../utils/logs";

interface Props {
	plugin: DailyTracker,
	modal: Modal
}

function CreateCustomTrackerForm({ plugin, modal }: Props) {
	const [draftTrackerInfos, setDraftTrackerInfos] = useState<{
		name: string,
		color: string,
		frequency: Frequency
		type: CustomTrackerType
	}>({color: "#000000", name: "", type: "check", frequency: undefined});
	const [draftNumberTracker, setDraftNumberTracker] = useState<NumberTracker | DurationTracker | RateTracker>({
		goal: 0,
		step: 1,
		type: "number",
		unit: "L",
		value: 0
	});
	const [draftTextTracker, setDraftTextTracker] = useState<TextTracker>({
		goal: 0,
		type: "text",
		value: ""
	});
	const [frequencyType, setFrequencyType] = useState<"interval" | "weekdays">("weekdays");

	useEffect(() => {
		const updateNumberType = () => {
			if(draftTrackerInfos.type == "duration"){
				setDraftNumberTracker({
					goal: 1,
					step: 0.5,
					type: "duration",
					unit: "hours",
					value: 0
				})
			}
			if(draftTrackerInfos.type == "rate"){
				setDraftNumberTracker({
					goal: 0,
					type: "rate",
					value: 0
				})
			}
			if(draftTrackerInfos.type == "number"){
				setDraftNumberTracker({
					goal: 1,
					step: 1,
					type: "number",
					unit: "L",
					value: 0
				})
			}
		}
		updateNumberType()
	}, [draftTrackerInfos.type]);

	useEffect(() => {
		const updateFrequencyType = () => {
			if(frequencyType == "weekdays"){
				setDraftTrackerInfos((p) => ({...p, frequency: { type: "weekdays", days: [] as DayNumber[] } as Frequency}));
			} else {
				setDraftTrackerInfos((p) => ({...p, frequency: { type: "interval", interval: { interval: 1, lastDate: "", nextDate: new Date().toLocaleDateString("fr-CA") } } as Frequency}));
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
				if(draftTrackerInfos.name == "" || plugin.settings.customTrackers.map((t) => t.name).includes(draftTrackerInfos.name)) return;


				if(["number", "duration", "rate"].includes(draftTrackerInfos.type)){
					plugin.settings.customTrackers.push({
						name: draftTrackerInfos.name,
						color: draftTrackerInfos.color,
						tracker: {...draftNumberTracker},
						frequency: draftTrackerInfos.frequency
					});
				} else if(draftTrackerInfos.type == "text"){
					plugin.settings.customTrackers.push({
						name: draftTrackerInfos.name,
						color: draftTrackerInfos.color,
						tracker: {...draftTextTracker},
						frequency: draftTrackerInfos.frequency
					});
				} else {
					plugin.settings.customTrackers.push({
						name: draftTrackerInfos.name,
						color: draftTrackerInfos.color,
						tracker: {
							type: "check",
							goal: true,
							value: false
						},
						frequency: draftTrackerInfos.frequency
					});
				}
				void plugin.saveSettings().then(() => {
					modal.close();
				})
			}}>
				<h1 style={{
					textAlign: "center",
					margin: 0
				}}>Create a custom tracker</h1>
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
						<input id={'daily-tracker-custom-name'} type="text" value={draftTrackerInfos.name}
							   onChange={(e) => setDraftTrackerInfos((p) => ({...p, name: e.target.value}))}/>
					</div>
					<div className={"daily-tracker-custom-trackers-form-element"} style={{
						width: "fit-content"
					}}>
						<label htmlFor={"daily-tracker-custom-color"}>Color</label>
						<input id={'daily-tracker-custom-color'} type="color" value={draftTrackerInfos.color}
							   onChange={(e) => setDraftTrackerInfos((p) => ({...p, color: e.target.value}))}/>
					</div>
				</div>
				<div className={"daily-tracker-custom-trackers-form-element"} style={{
					alignItems: "start"
				}}>
					<label htmlFor={"daily-tracker-custom-type"}>Tracker type</label>
					<select id={"daily-tracker-custom-type"} value={draftTrackerInfos.type} onChange={(e) => {
						setDraftTrackerInfos((p) => ({
							...p,
							type: (e.target.value as CustomTrackerType)
						}))
					}}>
						<option value={"check"}>Check</option>
						<option value={"number"}>Number</option>
						<option value={"duration"}>Duration</option>
						<option value={"rate"}>Rate</option>
						<option value={"text"}>Text</option>
					</select>
				</div>

				{
					["number", "duration", "rate"].includes(draftTrackerInfos.type) && (
						<div>
							<NumberForm draftNumberTracker={draftNumberTracker}
							            setDraftNumberTracker={setDraftNumberTracker}/>
						</div>
					)
				}
				{
					draftTrackerInfos.type == "text" && (
						<div className={"daily-tracker-custom-trackers-form-element"}>
							<label htmlFor={"daily-tracker-custom-text-length"}>Length goal</label>
							<div style={{
								display: "flex",
								gap: "10px"
							}}>
								<input id={"daily-tracker-custom-text-length"} type="number" value={draftTextTracker.goal} max={399} onChange={(e) => {
									setDraftTextTracker((p) => ({...p, goal: e.target.valueAsNumber}))
								}}/>
								<p>characters</p>
							</div>
						</div>
					)
				}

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
										const isSelected = draftTrackerInfos.frequency?.days?.includes(d.id) || false;
										return (
											<label key={d.id} style={{
												position: "relative"
											}} className={isSelected ? "daily-tracker-frequency-label-selected" : undefined}>
												<span className={"daily-tracker-frequency-span"}>{d.name.charAt(0)}</span>
												<input id={`daily-tracker-${d.name}`} className={"daily-tracker-frequency-input"} type="checkbox" checked={isSelected} onChange={(e) => {
												setDraftTrackerInfos((p) => {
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
								<input id={`daily-tracker-frequency-interval`} type="number" value={draftTrackerInfos.frequency?.interval?.interval || 1} step={1} min={1} onChange={(e) => {
									setDraftTrackerInfos((p) => ({...p, frequency: { type: "interval", interval: { interval: e.target.valueAsNumber || 1, lastDate: "", nextDate: new Date().toLocaleDateString("fr-CA") }} as Frequency}))
								}}/>
								<span>days</span>
							</div>
						)
					}
				</div>

				<button type="submit">Create tracker</button>
			</form>
		</div>
	)
}

export default CreateCustomTrackerForm;
