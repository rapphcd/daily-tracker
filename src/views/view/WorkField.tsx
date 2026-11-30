import {useTracking} from "../TrackingContext";
import {ChangeEvent} from "react";

interface Props {
	handleWorkTimeChange: (e: ChangeEvent<HTMLInputElement>) => void
}

function WorkField({ handleWorkTimeChange } : Props) {
	const {selectedLog, saveTodayLog} = useTracking();

	if (selectedLog == undefined) return <div></div>;

	return (
		<div className="daily-tracker-recap-subcard daily-tracker-work">
			<h3 className="daily-tracker-duration-heading">Work time</h3>
			<div className="daily-tracker-work-controls">
				<button onClick={() => {
					if (selectedLog == undefined) return;
					if (selectedLog.workTime - 0.5 < 0) return;

					saveTodayLog({
						...selectedLog,
						workTime: selectedLog.workTime - 0.5
					});
				}}>-</button>
				<input
					className="daily-tracker-work-input"
					type="number"
					name="worktime"
					id="worktime"
					min={0}
					step={0.5}
					max={24}
					value={selectedLog.workTime}
					onChange={handleWorkTimeChange}
				/>
				<button onClick={() => {
					if (selectedLog == undefined) return;
					if (selectedLog.workTime + 0.5 > 24) return;

					saveTodayLog({
						...selectedLog,
						workTime: selectedLog.workTime + 0.5
					});
				}}>+</button>
			</div>
		</div>
	)
}

export default WorkField;
