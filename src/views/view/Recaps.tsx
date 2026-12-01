import DailyTracker from "../../main";
import {useState} from "react";
import RecapWidget from "./RecapWidget";
import {getRecap} from "../utils/logs";

interface Props {
	plugin: DailyTracker
}

function Recaps({ plugin } : Props) {
	const [recapMode, setRecapMode] = useState<"month" | "year">("month");

	return (
		<div  style={{
			display: "flex",
			flexDirection: "column",
			justifyContent: "center",
			alignItems: "center",
			gap: "1rem"
		}}>
			<div style={{
				display: "flex",
				width: "fit-content",
				borderRadius: "var(--radius-l)",
				border: "3px solid var(--background-modifier-border)"
			}}>
				{
					["Month", "Year"].map((t, i) => (
						<button key={t} style={{
							width: "10rem",
							borderRadius: i == 0 ? "var(--radius-m) 0 0 var(--radius-m)" : "0 var(--radius-m) var(--radius-m) 0"
						}} disabled={recapMode == t.toLowerCase()} onClick={() => {
							setRecapMode(t.toLowerCase() as "month" | "year")
						}}>{t}</button>
					))
				}
			</div>
			<div style={{
				width: "100%"
			}}>
				{
					recapMode == "month" ? (
						<RecapWidget recap={getRecap("months", new Date().getMonth() + 1, plugin)}></RecapWidget>
					) : (
						<RecapWidget recap={getRecap("year", new Date(new Date().toLocaleDateString("fr-CA")).getFullYear(), plugin)}></RecapWidget>
					)
				}
			</div>
		</div>
	)
}

export default Recaps;
