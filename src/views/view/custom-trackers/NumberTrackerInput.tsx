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
		<input
			id={`tracker-${name}`}
			name={name}
			type={"number"}
			defaultValue={tracker.value}
			disabled={tracker.goal == tracker.value}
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
	)
}

export default NumberTrackerInput
