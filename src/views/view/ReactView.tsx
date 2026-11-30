import DailyRecap from "./DailyRecap";
import MonthRecap from "./MonthRecap";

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
				<MonthRecap></MonthRecap>
			</div>
		</div>
	);
}

export default ReactView;


