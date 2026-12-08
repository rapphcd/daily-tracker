import {CheckTracker, Frequency} from "../../../types";
import {useTracking} from "../../TrackingContext";

interface Props {
	name: string,
	color: string,
	tracker: CheckTracker,
	frequency: Frequency
}

function CheckTrackerInput({tracker, name, color, frequency}: Props) {
	const {selectedLog, saveTodayLog} = useTracking();

	if (!selectedLog) return null;
	return (
		<input
			className="daily-tracker-custom-tracker-input"
			id={`tracker-${name}`}
			name={name}
			type={"checkbox"}
			checked={tracker.value}
			onChange={(e) => {
				saveTodayLog({
					...selectedLog,
					customTrackers: [...selectedLog.customTrackers.filter((t) => t.name != name), {
						name,
						color,
						frequency,
						tracker: {...tracker, value: e.target.checked}
					}]
				});
			}}
		/>
	)
}

export default CheckTrackerInput
