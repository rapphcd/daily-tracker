import DailyRecap from "./DailyRecap";
import Calendar from "./Calendar";

export function ReactView(){

	return (
		<div style={{
			display: "flex",
			flexDirection: "column",
			gap: "0.5rem",
			maxWidth: "100%",
			overflow: "hidden"
		}}>
			<DailyRecap></DailyRecap>
			<div style={{
				display: "flex",
				flexDirection: "column",
				gap: "0.5rem"
			}}>
				<Calendar></Calendar>
			</div>
		</div>
	);
}

export default ReactView;


