import {useState} from "react";
import {useTracking} from "../TrackingContext";
import {getValueCompletion, getProgressValues, getSleepCompletion} from "../utils/logs";

const monthsNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const daysNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function MonthRecap() {
	const {logs, setActiveLog, selectedDate, plugin} = useTracking();
	const [calendarMode, setCalendarMode] = useState<"mood" | "sleep" | "completion" | "energy">("completion")

	const [actDate, setActDate] = useState(new Date());

	const year = actDate.getFullYear();
	const month = actDate.getMonth();

	const firstDay = new Date(year, month, 1).getDay();
	const startDiff = firstDay === 0 ? 6 : firstDay - 1;

	const numberOfDay = new Date(year, month + 1, 0).getDate();

	const days = [];

	for (let i = 0; i < startDiff; i++) {
		days.push(null);
	}

	for (let d = 1; d <= numberOfDay; d++) {
		days.push(d);
	}

	const changeMonth = (direction: number) => {
		setActDate(new Date(year, month + direction, 1));
	};

	const getNote = (jour: number | null) => {
		if (jour == null) return false;
		const str = `${year}-${month + 1 < 10 ? "0" : ""}${month + 1}-${jour < 10 ? "0" : ""}${jour}`;
		return logs[str]
	}

	const isSelected = (jour: number | null) => {
		if (jour == null) return false;
		const str = `${year}-${month + 1 < 10 ? "0" : ""}${month + 1}-${jour < 10 ? "0" : ""}${jour}`;
		return str == selectedDate;
	};

	return (
		<div style={{
			backgroundColor: "var(--background-primary)",
			borderRadius: "var(--radius-m)",
			height: "max-content",
			width: "100%",
			padding: "0 1rem 1.5rem 1rem"
		}}>
			<div style={{
				width: '100%',
				display: "flex",
				flexDirection: "column",
				justifyContent: "center",
				alignItems: "center"
			}}>
				<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: "100%", gap: "1rem", marginTop: "1rem"}}>
					<div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', width: "fit-content", gap: "0.2rem"}}>
						{
							[0.25, 0.62, 1].map((c) => (
								<div>
									<div key={c} style={{
										height: "1rem",
										width: "1rem",
										borderRadius: "var(--radius-s)",
										backgroundColor: `rgba(100, 100, 100, ${c})`,
									}}></div>
									<span style={{
										fontSize: "10px"
									}}>{c == 0.25  && "less"}{c == 0.62 && "med"}{c == 1 && "more"}</span>
								</div>
							))
						}
					</div>
					<div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', width: "fit-content", gap: "0.5rem"}}>
						<select value={calendarMode} onChange={(e) => {
							setCalendarMode(e.target.value as "mood" | "sleep" | "completion" | "energy")
						}}>
							{
								["mood", "sleep", "completion", "energy"].map((s) => (
									<option key={s} value={s}>{s}</option>
								))
							}
						</select>
						<p>score</p>
					</div>
				</div>


				<div style={{
					width: "100%",
					height: "1px",
					margin: "0.5rem 0",
					backgroundColor: "var(--background-modifier-border)"
				}}></div>

				<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: "100%"}}>
					<button onClick={() => changeMonth(-1)}> {"<"} </button>
					<h5>{monthsNames[month]} {year}</h5>
					<button onClick={() => changeMonth(1)}> {">"} </button>
				</div>

				<div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', textAlign: 'center', gap: "2px"}}>
					{daysNames.map((j) => (
						<div key={j} style={{
							padding: '0rem',
							textWrap: "nowrap",
							textOverflow: "ellipsis",
							fontWeight: "bold"
						}}>{j}</div>
					))}
					{days.map((jour, index) => {
						const note = getNote(jour)
						let completedLevel = 0;

						if(note){
							switch (calendarMode){
								case "completion": {
									const [val, max] = getProgressValues(note, plugin);
									completedLevel = (val / max);
									break;
								}
								case "mood":{
									const [val, max] = getValueCompletion(note, "mood");
									completedLevel = (val / max);
									break;
								}
								case "energy":{
									const [val, max] = getValueCompletion(note, "energy");
									completedLevel = (val / max);
									break;
								}
								case "sleep":{
									const [val, max] = getSleepCompletion(note);
									completedLevel = (val / max);
									break;
								}
							}
						}

						return (
							<div
								key={`${index}-${month}-${year}`}
								style={{
									padding: '0.4rem',
									width: "auto",
									borderRadius: "var(--radius-m)",
									backgroundColor: `rgba(100, 100, 100, ${completedLevel})`,
									color: `${completedLevel > 0.6 ? "white" : "var(--text-normal)"}`,
									textDecoration: note ? "underline" : "",
									cursor: jour ? 'pointer' : 'default',
									border: `2px solid ${isSelected(jour) ? "var(--interactive-accent)" : "transparent"}`
								}}
								onClick={() => {
									if (jour == null) return;
									const str = `${year}-${month + 1 < 10 ? "0" : ""}${month + 1}-${jour < 10 ? "0" : ""}${jour}`;
									setActiveLog(str, false);
								}}
								onDoubleClick={() => {
									if (jour == null) return;
									const str = `${year}-${month + 1 < 10 ? "0" : ""}${month + 1}-${jour < 10 ? "0" : ""}${jour}`;
									setActiveLog(str, true);
								}}
							>
								{jour}
							</div>
						)
					})}
				</div>
			</div>
		</div>
	);
}

export default MonthRecap;
