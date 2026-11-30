import {useTracking} from "../TrackingContext";

type Energy = 1 | 2 | 3 | 4 | 5;

function EnergyField() {
	const {selectedLog, saveTodayLog} = useTracking();

	if (selectedLog == undefined) return <div></div>;

	return (
		<div className={"daily-tracker-recap-subcard"}>
			<h3 className="daily-tracker-field-heading">Energy</h3>
			<input
				className="daily-tracker-mood"
				style={{
					width: "100%"
				}}
				type="range"
				name="note"
				id="note"
				min="1"
				max="5"
				list="values"
				defaultValue={selectedLog.energy}
				onChange={(e) => {
					const value = e.target.valueAsNumber;
					if (value > 5 || value < 1) return;
					const val = value as Energy;
					saveTodayLog({
						...selectedLog,
						energy: val
					});
				}}
			/>
			<div className="labels daily-tracker-mood-labels">
				<span>🪫</span>
				<span>🔌</span>
				<span>💡</span>
				<span>⚡️</span>
				<span>🔋</span>
			</div>
		</div>
	)
}

export default EnergyField;
