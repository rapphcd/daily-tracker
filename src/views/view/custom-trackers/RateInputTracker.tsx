import {RateTracker} from "../../../types";
import {useTracking} from "../../TrackingContext";

interface Props {
	name: string,
	color: string,
	tracker: RateTracker
}

function NumberTrackerInput({tracker, name, color}: Props) {
	const {selectedLog, saveTodayLog} = useTracking();
	if (!selectedLog) return null;
	return (
		<div className="daily-tracker-custom-tracker-input">
			<input
				className="daily-tracker-custom-tracker-input"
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
