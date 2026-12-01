import DailyTracker from "../../main";
import {useState} from "react";
import RecapWidget from "./RecapWidget";

interface Props {
	plugin: DailyTracker
}

function Recaps({ plugin } : Props) {
	const [recapMode, setRecapMode] = useState<"month" | "year">("month");

	return (
		<div>
			<div style={{
				display: "flex",
				gap: "1rem"
			}}>
				{
					["Month", "Year"].map((t) => (
						<button style={{
							width: "100%"
						}} disabled={recapMode == t.toLowerCase()} onClick={() => {
							setRecapMode(t.toLowerCase() as "month" | "year")
						}}>{t}</button>
					))
				}
			</div>
		</div>
	)
}

export default Recaps;
