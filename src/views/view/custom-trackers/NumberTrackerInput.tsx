import {DurationTracker, NumberTracker} from "../../../types";
import {useTracking} from "../../TrackingContext";

interface Props {
	name: string,
	color: string,
	tracker: NumberTracker | DurationTracker
}

function NumberTrackerInput({tracker, name, color}: Props) {
	const {selectedLog, saveTodayLog} = useTracking();
	if (!selectedLog) return null;
	return (
		<div style={{
			display: "flex",
			alignItems: "center",
			width: "100%",
			gap: "0.5rem"
		}}>
			<button disabled={tracker.value-tracker.step < 0} onClick={() => {
				saveTodayLog({
					...selectedLog,
					customTrackers: [...selectedLog.customTrackers.filter((t) => t.name != name), {
						name,
						color,
						tracker: {...tracker, value: tracker.value-tracker.step}
					}]
				});
			}}>-</button>
			<input
				id={`tracker-${name}`}
				style={{
					maxWidth: "fit-content",
					textAlign: "center",
					minWidth: 0
				}}
				name={name}
				step={tracker.step}
				type={"number"}
				value={tracker.value}
				max={tracker.goal}
				onChange={(e) => {
					saveTodayLog({
						...selectedLog,
						customTrackers: [...selectedLog.customTrackers.filter((t) => t.name != name), {
							name,
							color,
							tracker: {...tracker, value: e.target.valueAsNumber}
						}]
					});
				}}
			/>
			<p style={{
				margin: 0
			}}>{tracker.unit}</p>
			<button disabled={tracker.value+tracker.step > tracker.goal} onClick={() => {
				saveTodayLog({
					...selectedLog,
					customTrackers: [...selectedLog.customTrackers.filter((t) => t.name != name), {
						name,
						color,
						tracker: {...tracker, value: tracker.value+tracker.step}
					}]
				});
			}}>+</button>
		</div>
	)
}

export default NumberTrackerInput
