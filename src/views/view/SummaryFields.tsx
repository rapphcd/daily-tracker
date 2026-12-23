import {useTracking} from "../TrackingContext";
import {Tag} from "../../types";
import {ChangeEvent, useState} from "react";
import {appHasDailyNotesPluginLoaded, getAllDailyNotes, getDailyNote} from "obsidian-daily-notes-interface";
import {moment} from "obsidian";


function SummaryFields() {
	const {selectedLog, saveTodayLog, selectedDate} = useTracking();
	const [menu, setMenu] = useState(false);

	const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
		if(selectedLog == undefined) return;
		const value = e.target.value;
		saveTodayLog({
			...selectedLog,
			summary: value
		});

		if(!appHasDailyNotesPluginLoaded()) return;

		const open = value.lastIndexOf("[[");
		const close = value.lastIndexOf("]]");

		if(open != -1){
			setMenu(open > close);
		} else {
			setMenu(false);
		}
	}

	if (selectedLog == undefined) return <div></div>

	return (
		<div className={"daily-tracker-recap-subcard"}>
			<h3 className="daily-tracker-field-heading">Summary</h3>
			<div style={{
				display: "flex",
				flexDirection: "column",
				gap: "1rem",
				position: "relative"
			}}>
				<textarea
					className="daily-tracker-summary"
					name="summary"
					id="summary"
					rows={4}
					maxLength={400}
					defaultValue={selectedLog.summary}
					onChange={handleChange}
				/>
				{
					menu && (
						<div
							style={{
								position: "absolute",
								top: "100%",
								left: 0,
								zIndex: 10,
							}}
						>
							<button type="button" onClick={() => {
								const dn = getDailyNote(moment(selectedDate), getAllDailyNotes())

								console.log(dn)
							}}>
								Daily note ({selectedDate})
							</button>
						</div>
					)
				}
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
