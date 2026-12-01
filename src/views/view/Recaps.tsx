import DailyTracker from "../../main";
import {useEffect, useState} from "react";
import RecapWidget from "./RecapWidget";
import {buildRecap} from "../utils/logs";
import {GlobalRecap, MonthNumber} from "../../types";

const months = {
	1: "January",
	2: "February",
	3: "March",
	4: "April",
	5: "May",
	6: "June",
	7: "July",
	8: "August",
	9: "September",
	10: "October",
	11: "November",
	12: "December",
};

interface Props {
	plugin: DailyTracker
}

function Recaps({ plugin } : Props) {
	const [recapMode, setRecapMode] = useState<"months" | "years">("months");
	const [selectedRecap, setSelectedRecap] = useState<GlobalRecap | null>(null);
	const [month, setMonth] = useState(new Date().getMonth() + 1);

	useEffect(() => {
		const updateRecap = () => {
			setSelectedRecap(buildRecap(recapMode, month, new Date(new Date().toLocaleDateString("fr-CA")).getFullYear(), plugin.settings.logs))
		}

		updateRecap();
	}, [recapMode, month])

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
					["Months", "Years"].map((t, i) => (
						<button key={t} style={{
							width: "10rem",
							borderRadius: i == 0 ? "var(--radius-m) 0 0 var(--radius-m)" : "0 var(--radius-m) var(--radius-m) 0"
						}} disabled={recapMode == t.toLowerCase()} onClick={() => {
							setRecapMode(t.toLowerCase() as "months" | "years")
						}}>{t}</button>
					))
				}
			</div>
			{
				recapMode == "months" && (
					<div style={{
						display: "flex",
						width: "fit-content",
						alignItems: "center",
						gap: "1rem"
					}}>
						<button disabled={month <= 1} onClick={() => {
							setMonth((p) => p-1)
						}}>{"<"}</button>
						<span style={{
							width: "8rem",
							textAlign: "center"
						}}>{months[month as MonthNumber]}</span>
						<button disabled={month >= 12 || month >= (new Date().getMonth() + 1)} onClick={() => {
							setMonth((p) => p+1)
						}}>{">"}</button>
					</div>
				)
			}
			{
				selectedRecap != null && (
					<div style={{
						width: "100%"
					}}>
						{
							recapMode == "months" ? (
								<RecapWidget recap={selectedRecap}></RecapWidget>
							) : (
								<RecapWidget recap={selectedRecap}></RecapWidget>
							)
						}
					</div>
				)
			}
		</div>
	)
}

export default Recaps;
