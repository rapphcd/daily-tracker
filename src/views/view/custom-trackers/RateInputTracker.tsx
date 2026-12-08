import {Frequency, RateTracker} from "../../../types";
import {useTracking} from "../../TrackingContext";

interface Props {
	name: string,
	color: string,
	tracker: RateTracker,
	frequency: Frequency
}

function NumberTrackerInput({tracker, name, color, frequency}: Props) {
	const {selectedLog, saveTodayLog} = useTracking();
	if (!selectedLog) return null;
	return (
		<div className="daily-tracker-custom-tracker-input" style={{
			gap: "0.5rem"
		}}>
			<input
				id={`tracker-${name}`}
				style={{
					width: "100%"
				}}
				name={name}
				type={"range"}
				defaultValue={tracker.value}
				min={1}
				max={5}
				onChange={(e) => {
					saveTodayLog({
						...selectedLog,
						customTrackers: [...selectedLog.customTrackers.filter((t) => t.name != name), {
							name,
							color,
							frequency,
							tracker: {...tracker, value: e.target.valueAsNumber}
						}]
					});
				}}
			/>
			<div className="labels daily-tracker-mood-labels">
				<span>1</span>
				<span>2</span>
				<span>3</span>
				<span>4</span>
				<span>5</span>
			</div>
		</div>

	)
}

export default NumberTrackerInput
