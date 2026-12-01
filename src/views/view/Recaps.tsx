import DailyTracker from "../../main";
import {useMemo, useState} from "react";
import RecapWidget from "./RecapWidget";
import {buildRecap} from "../utils/logs";
import {MonthNumber} from "../../types";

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
	const now = new Date();
	const currentYear = now.getFullYear();
	const currentMonth = now.getMonth() + 1;
	const [recapMode, setRecapMode] = useState<"months" | "years">("months");
	const [month, setMonth] = useState(currentMonth);
	const [year, setYear] = useState(currentYear);

	const selectedRecap = useMemo(() => {
			return buildRecap(recapMode, month, year, plugin.settings.logs)
		}, [recapMode, month, year, plugin.settings.logs]);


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
			<div style={{
				display: "flex",
				width: "fit-content",
				alignItems: "center",
				gap: "1rem"
			}}>
				<button disabled={year <= 2000} onClick={() => {
					setYear((p) => p-1)
				}}>{"<"}</button>
				<span style={{
					width: "8rem",
					textAlign: "center"
				}}>{year}</span>
				<button disabled={year >= currentYear} onClick={() => {
					const newYear = year + 1;

					if(newYear == currentYear && month > currentMonth){
						setMonth(currentMonth)
					}

					setYear(newYear)
				}}>{">"}</button>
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
						<button disabled={month >= 12 || ( year == currentYear && month >= currentMonth)} onClick={() => {
							setMonth((p) => p+1)
						}}>{">"}</button>
					</div>
				)
			}
			<div style={{
				width: "100%"
			}}>
				<RecapWidget recap={selectedRecap}></RecapWidget>
			</div>
		</div>
	)
}

export default Recaps;
