import {CheckTracker} from "../../../types";
import {useTracking} from "../../TrackingContext";

interface Props {
	name: string,
	color: string,
	tracker: CheckTracker
}

function CheckTrackerInput({tracker, name, color}: Props) {
	const {selectedLog, saveTodayLog} = useTracking();

	if (!selectedLog) return null;
	return (
		<input
			className="daily-tracker-custom-tracker-input"
			id={`tracker-${name}`}
			name={name}
			type={"checkbox"}
			defaultChecked={tracker.value}
			onChange={(e) => {
				saveTodayLog({
					...selectedLog,
					customTrackers: [...selectedLog.customTrackers.filter((t) => t.name != name), {
						name,
						color,
						tracker: {...tracker, value: e.target.checked}
					}]
				});
			}}
		/>
	)
}

export default CheckTrackerInput
