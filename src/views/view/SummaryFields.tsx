import {useTracking} from "../TrackingContext";
import {Tag} from "../../types";


function SummaryFields() {
	const {selectedLog, saveTodayLog} = useTracking();

	if (selectedLog == undefined) return <div></div>

	return (
		<div className={"daily-tracker-recap-subcard"}>
			<h3 className="daily-tracker-field-heading">Summary</h3>
			<div style={{
				display: "flex",
				flexDirection: "column",
				gap: "1rem"
			}}>
				<textarea
					className="daily-tracker-summary"
					name="summary"
					id="summary"
					rows={4}
					maxLength={400}
					defaultValue={selectedLog.summary}
					onChange={(e) => {
						saveTodayLog({
							...selectedLog,
							summary: e.target.value
						});
					}}
				/>
				<select defaultValue={selectedLog.tag || ""} onChange={(e) => {
					const val = e.target.value as Tag;
					saveTodayLog({
						...selectedLog,
						tag: val
					});
				}}>
					<option value={""}>Select</option>
					<option value={"study"}>Study</option>
					<option value={"work"}>Work</option>
					<option value={"rest"}>Rest</option>
					<option value={"holiday"}>Holiday</option>
				</select>
			</div>
		</div>
	)
}

export default SummaryFields;
