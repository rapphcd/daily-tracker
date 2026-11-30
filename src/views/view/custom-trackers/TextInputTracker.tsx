import {TextTracker} from "../../../types";
import {useTracking} from "../../TrackingContext";

interface Props {
	name: string,
	color: string,
	tracker: TextTracker
}

function TextInputTracker({tracker, name, color}: Props) {
	const {selectedLog, saveTodayLog} = useTracking();
	if (!selectedLog) return null;
	return (
		<input
			id={`tracker-${name}`}
			name={name}
			type={"text"}
			defaultValue={tracker.value}
			disabled={tracker.goal == tracker.value.length}
			onChange={(e) => {
				saveTodayLog({
					...selectedLog,
					customTrackers: [...selectedLog.customTrackers.filter((t) => t.name != name), {
						name,
						color,
						tracker: {...tracker, value: e.target.value}
					}]
				});
			}}
		/>
	)
}

export default TextInputTracker
