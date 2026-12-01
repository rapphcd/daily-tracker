import {useTracking} from "../TrackingContext";
import NumberTrackerInput from "./custom-trackers/NumberTrackerInput";
import CheckTrackerInput from "./custom-trackers/CheckTrackerInput";
import RateInputTracker from "./custom-trackers/RateInputTracker";
import TextInputTracker from "./custom-trackers/TextInputTracker";

const priorities = {
	check: 1,
	number: 2,
	duration: 3,
	text: 4,
	rate: 5,
}

function HabitsFields() {
	const {selectedLog} = useTracking();
	if (selectedLog == undefined) return <div></div>;

	return (
		<div className={"daily-tracker-recap-subcard"} style={{
			display: "flex",
			flexDirection: "column",
			gap: "1.5rem"
		}}>
			<h3 className="daily-tracker-field-heading">Custom Trackers</h3>
			<div className="daily-tracker-custom-trackers-list">
				{
					selectedLog.customTrackers.filter((t) => t.tracker.type != "rate").sort((a, b) => priorities[a.tracker.type] < priorities[b.tracker.type] ? -1 : 1).map((tracker) => {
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
							<div key={tracker.name}
							     className={`daily-tracker-custom-tracker ${tracker.tracker.type == "check" ? "daily-tracker-custom-tracker-input-check" : ""}`}>
								<label htmlFor={`tracker-${tracker.name}`} className={"truncate"} style={{
									minWidth: "0",
									display: "flex",
									gap: "10px"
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
					})
				}
			</div>
			<div style={{
				display: "flex",
				flexDirection: "column",
				gap: "1rem"
			}}>
				{
					selectedLog.customTrackers.filter((t) => t.tracker.type == "rate").map((tracker) => {
						if(tracker.tracker.type != "rate") return <div></div>;
						return (
							<div key={tracker.name}
								 className={`daily-tracker-custom-tracker`}>
								<label htmlFor={`tracker-${tracker.name}`} className={"truncate"} style={{
									minWidth: "0",
									display: "flex",
									gap: "10px"
								}}>
								<span style={{
									height: "1rem",
									width: "1rem",
									borderRadius: "100%",
									backgroundColor: tracker.color
								}}></span><span>{tracker.name.charAt(0).toUpperCase() + tracker.name.slice(1)}</span>
								</label>
								<RateInputTracker name={tracker.name} color={tracker.color} tracker={tracker.tracker}/>
							</div>
						)
					})
				}
			</div>
		</div>
	)
}

export default HabitsFields;
