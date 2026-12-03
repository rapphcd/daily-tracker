import {DurationTracker, NumberTracker, RateTracker} from "../../../types";
import {Dispatch, SetStateAction} from "react";

interface Props {
	draftNumberTracker: NumberTracker | DurationTracker | RateTracker,
	setDraftNumberTracker: Dispatch<SetStateAction<NumberTracker | DurationTracker | RateTracker>>
}

function NumberForm({ draftNumberTracker, setDraftNumberTracker} : Props) {
	return (
		<div style={{
			display: "grid",
			gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
			gap: "1rem"
		}}>
			{
				draftNumberTracker.type != "rate" && (
					<div className={"daily-tracker-custom-trackers-form-element"}>
						<label htmlFor={"daily-tracker-custom-goal"}>Goal</label>
						<input id={"daily-tracker-custom-goal"} type={"number"} value={draftNumberTracker.goal} onChange={(e) => setDraftNumberTracker((p) => ({...p, goal: e.target.valueAsNumber}))}/>
					</div>
				)
			}

			<div className={"daily-tracker-custom-trackers-form-element"}>
				<label htmlFor={"daily-tracker-custom-number"}>Default value</label>
				<input id={"daily-tracker-custom-number"} type={"number"} min={draftNumberTracker.type == "rate" ? 1 : 0} max={draftNumberTracker.type == "rate" ? 5 : draftNumberTracker.goal} value={draftNumberTracker.value} onChange={(e) => setDraftNumberTracker((p) => ({...p, value: e.target.valueAsNumber}))}/>
			</div>

			{
				(draftNumberTracker.type == "number" || draftNumberTracker.type == "duration") && (
					<div className={"daily-tracker-custom-trackers-form-element"}>
						<label htmlFor={"daily-tracker-custom-step"}>Step</label>
						<input id={"daily-tracker-custom-step"} min={0.1} step={0.1} type={"number"} value={draftNumberTracker.step} onChange={(e) => setDraftNumberTracker((p) => {
							if(p.type == "duration") return {...p, step: e.target.valueAsNumber};
							return {...p, step: 1}
						})}/>
					</div>
				)
			}

			{
				(draftNumberTracker.type == "number" || draftNumberTracker.type == "duration") && (
					<div className={"daily-tracker-custom-trackers-form-element"}>
						<label htmlFor={"daily-tracker-custom-unit"}>Unit</label>
						<input id={"daily-tracker-custom-unit"} type={"text"} value={draftNumberTracker.unit} onChange={(e) => setDraftNumberTracker((p) => ({...p, unit: e.target.value}))}/>
					</div>
				)
			}
		</div>
	)
}

export default NumberForm;
