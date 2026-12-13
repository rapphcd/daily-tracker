import {useTracking} from "../TrackingContext";
import NumberTrackerInput from "./custom-trackers/NumberTrackerInput";
import CheckTrackerInput from "./custom-trackers/CheckTrackerInput";
import RateInputTracker from "./custom-trackers/RateInputTracker";
import TextInputTracker from "./custom-trackers/TextInputTracker";
import {sortTrackers} from "../utils/logs";
import {getStreakForTracker} from "../utils/streaks";

function HabitsFields() {
	const {selectedLog, plugin, logs} = useTracking();
	if (selectedLog == undefined) return <div></div>;

	return (
		<div className={"daily-tracker-recap-subcard"} style={{
			display: "flex",
			flexDirection: "column",
			alignItems: "start",
			gap: "0.75rem",
			height: "fit-content"
		}}>
			<h3 className="daily-tracker-field-heading">Custom Trackers</h3>
			<div className="daily-tracker-custom-trackers-list">
				{
					selectedLog.customTrackers.filter((t) => t.tracker.type != "rate").sort((a, b) => sortTrackers(a, b)).map((tracker) => {
						let toReturn = <div></div>;
						let checked = tracker.tracker.value == tracker.tracker.goal;
						switch (tracker.tracker.type) {
							case "number":
								toReturn = <NumberTrackerInput name={tracker.name} color={tracker.color}
															   tracker={tracker.tracker} frequency={tracker.frequency}/>;
								break;
							case "duration":
								toReturn = <NumberTrackerInput name={tracker.name} color={tracker.color}
															   tracker={tracker.tracker} frequency={tracker.frequency}/>;
								break;
							case "check":
								toReturn = <CheckTrackerInput name={tracker.name} color={tracker.color}
															  tracker={tracker.tracker} frequency={tracker.frequency}/>;
								break;
							case "text":
								checked = tracker.tracker.value.length == tracker.tracker.goal;
								toReturn = <TextInputTracker name={tracker.name} color={tracker.color}
															 tracker={tracker.tracker} frequency={tracker.frequency}/>;
								break;
						}

						let streak = 0;
						if (plugin.settings.streaks && tracker.tracker.type != "rate") {
							streak = getStreakForTracker(logs, tracker.name, tracker.frequency);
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
								}}></span><span>{streak > 0 && `${streak}${checked ? '🔥 ' : '⌛️ '}`} {tracker.name.charAt(0).toUpperCase() + tracker.name.slice(1)}</span>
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
				gap: "1rem",
				width: "100%"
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
								<RateInputTracker name={tracker.name} color={tracker.color} tracker={tracker.tracker} frequency={tracker.frequency}/>
							</div>
						)
					})
				}
			</div>
		</div>
	)
}

export default HabitsFields;
