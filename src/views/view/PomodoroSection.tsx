import {useTracking} from "../TrackingContext";
import {secondsToMinutes} from "../utils/logs";

function PomodoroSection() {
	const { pomodoro } = useTracking();
	const title = pomodoro.status == null ? "Pomodoro" : pomodoro.status?.charAt(0).toUpperCase() + pomodoro.status?.slice(1);
	return (
		<div className={"daily-tracker-recap-subcard"}>
			<h3 className="daily-tracker-field-heading">{title.replace("_", " ")}</h3>
			<div className="daily-tracker-habits">
				{secondsToMinutes(pomodoro.timeLeft)}
			</div>
		</div>
	)
}

export default PomodoroSection;
