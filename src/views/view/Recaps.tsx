import DailyTracker from "../../main";
import {useEffect, useState} from "react";
import RecapWidget from "./RecapWidget";
import {buildRecap} from "../utils/logs";
import {GlobalRecap} from "../../types";

interface Props {
	plugin: DailyTracker
}

function Recaps({ plugin } : Props) {
	const [recapMode, setRecapMode] = useState<"months" | "years">("months");
	const [selectedRecap, setSelectedRecap] = useState<GlobalRecap | null>(null);

	useEffect(() => {
		const updateRecap = () => {
			setSelectedRecap(buildRecap(recapMode, new Date().getMonth() + 1, new Date(new Date().toLocaleDateString("fr-CA")).getFullYear(), plugin.settings.logs))
		}

		updateRecap();
	}, [recapMode])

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
