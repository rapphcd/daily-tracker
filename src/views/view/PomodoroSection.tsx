import {useTracking} from "../TrackingContext";
import {secondsToMinutes} from "../utils/logs";

function PomodoroSection() {
	const { pomodoro, plugin, handlePomodoroClick, handlePomodoroSkipClick } = useTracking();
	const title = pomodoro.status == null ? "Pomodoro" : pomodoro.status?.charAt(0).toUpperCase() + pomodoro.status?.slice(1);
	return (
		<div className={"daily-tracker-recap-subcard daily-tracker-work"}>
			<h3 className="daily-tracker-duration-heading">{title.replace("_", " ")}</h3>
			<div className="daily-tracker-work-controls" style={{
				gap: "0.5rem"
			}}>
				<button onClick={() => handlePomodoroClick()}>{pomodoro.status == null ? "Start" : `${pomodoro.paused ? "⏸" : "▶"}`}</button>
				<div className={"daily-tracker-work-input"}>
					{
						pomodoro.status == null ? secondsToMinutes(plugin.settings.pomodoro.focus) : secondsToMinutes(pomodoro.timeLeft)
					}
				</div>
				<button onClick={() => handlePomodoroSkipClick()}>{ pomodoro.paused ? "⏹" : "▶▶" }</button>
			</div>
		</div>
	)
}

export default PomodoroSection;
