import {GlobalRecap} from "../../types";

interface Props {
	recap: GlobalRecap
}

function RecapWidget({ recap } : Props) {
	return (
		<div>
			<div>
				<h2>{recap.trackedDays}</h2>
				<p>tracked days</p>
			</div>
			<div>
				<h2>{recap.totalWork}</h2>
				<p>work time</p>
			</div>
			<div>
				<h2>{recap.avgSleep}</h2>
				<p>avg sleep</p>
			</div>
			<div>
				<h2>{recap.bestHabit}</h2>
				<p>best habit</p>
			</div>
		</div>
	)
}

export default RecapWidget;
