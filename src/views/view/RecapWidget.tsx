import {GlobalRecap} from "../../types";

interface Props {
	recap: GlobalRecap
}

function RecapWidget({ recap } : Props) {
	return (
		<div style={{
			display: "grid",
			gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
			gap: "0.5rem"
		}}>
			<div className={"daily-tracker-recap-card"}>
				<h2 className={"daily-tracker-recap-item-info"}>{recap.trackedDays}</h2>
				<p className={"daily-tracker-recap-item-subtext"}>tracked days</p>
			</div>
			<div className={"daily-tracker-recap-card"}>
				<h2 className={"daily-tracker-recap-item-info"}>{recap.studyDays > recap.workDays ? recap.studyDays : recap.workDays}</h2>
				<p className={"daily-tracker-recap-item-subtext"}>days with the tag "{recap.studyDays > recap.workDays ? "study" : "work"}"</p>
			</div>
			<div className={"daily-tracker-recap-card"}>
				<h2 className={"daily-tracker-recap-item-info"}>{recap.totalWork}</h2>
				<p className={"daily-tracker-recap-item-subtext"}>work time</p>
			</div>
			<div className={"daily-tracker-recap-card"}>
				<h2 className={"daily-tracker-recap-item-info"}>{recap.avgSleep}</h2>
				<p className={"daily-tracker-recap-item-subtext"}>avg sleep</p>
			</div>
			<div className={"daily-tracker-recap-card"}>
				<h2 className={"daily-tracker-recap-item-info"}>{recap.avgMood}</h2>
				<p className={"daily-tracker-recap-item-subtext"}>avg mood</p>
			</div>
			<div className={"daily-tracker-recap-card"}>
				<h2 className={"daily-tracker-recap-item-info"}>{recap.avgEnergy}</h2>
				<p className={"daily-tracker-recap-item-subtext"}>avg energy</p>
			</div>
			<div className={"daily-tracker-recap-card"}>
				<h2 className={"daily-tracker-recap-item-info"}>{recap.avgWork}</h2>
				<p className={"daily-tracker-recap-item-subtext"}>avg work</p>
			</div>
			<div className={"daily-tracker-recap-card"}>
				<h2 className={"daily-tracker-recap-item-info"}>{recap.bestHabit}</h2>
				<p className={"daily-tracker-recap-item-subtext"}>best habit with { recap.timesOfBestHab } times completed</p>
			</div>
		</div>
	)
}

export default RecapWidget;
