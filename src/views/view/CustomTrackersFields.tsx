import {useTracking} from "../TrackingContext";
import NumberTrackerInput from "./custom-trackers/NumberTrackerInput";
import CheckTrackerInput from "./custom-trackers/CheckTrackerInput";
import RateInputTracker from "./custom-trackers/RateInputTracker";
import TextInputTracker from "./custom-trackers/TextInputTracker";

function HabitsFields() {
	const {selectedLog} = useTracking();
	if (selectedLog == undefined) return <div></div>;

	return (
		<div className={"daily-tracker-recap-subcard"}>
			<h3 className="daily-tracker-field-heading">Custom Trackers</h3>
			<div className="daily-tracker-habits">
				{selectedLog.customTrackers.sort((a, b) => a.name < b.name ? -1 : 1).map((tracker) => {
					let toReturn = <div></div>;
					switch (tracker.tracker.type) {
						case "number":
							toReturn = <NumberTrackerInput name={tracker.name} color={tracker.color}
														   tracker={tracker.tracker}/>;
							break;
						case "duration":
							toReturn = <NumberTrackerInput name={tracker.name} color={tracker.color}
													   tracker={tracker.tracker}/>;
							break;
						case "check":
							toReturn = <CheckTrackerInput name={tracker.name} color={tracker.color}
														  tracker={tracker.tracker}/>;
							break;
						case "text":
							toReturn = <TextInputTracker name={tracker.name} color={tracker.color}
														 tracker={tracker.tracker}/>;
							break;
						case "rate":
							toReturn = <RateInputTracker name={tracker.name} color={tracker.color}
														 tracker={tracker.tracker}/>;
							break;
					}
					return (
						<div key={tracker.name}>
							<label htmlFor={`tracker-${tracker.name}`} className={"truncate"} style={{
								minWidth: "0",
								display: "flex",
								gap: "2"
							}}>
								<span style={{
									height: "1rem",
									width: "1rem",
									borderRadius: "100%",
									backgroundColor: tracker.color
								}}></span><span>{tracker.name.charAt(0).toUpperCase() + tracker.name.slice(1)}</span>
							</label>
							{toReturn}
						</div>
					)
				})}
			</div>
		</div>
	)
}

export default HabitsFields;
