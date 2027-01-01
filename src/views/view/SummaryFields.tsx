import {useTracking} from "../TrackingContext";
import {Tag} from "../../types";
import {ChangeEvent} from "react";
import {
	appHasDailyNotesPluginLoaded,
	createDailyNote,
	getAllDailyNotes,
	getDailyNote
} from "obsidian-daily-notes-interface";
import {moment, Platform} from "obsidian";


function SummaryFields() {
	const {selectedLog, saveTodayLog, selectedDate, plugin} = useTracking();

	const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
		if(selectedLog == undefined) return;
		const value = e.target.value;

		saveTodayLog({
			...selectedLog,
			summary: value
		});
	}

	const handleOpenDailyNote = async () => {
		const momentDate = moment(new Date(selectedDate));
		let dn = getDailyNote(momentDate, getAllDailyNotes());

		if (!dn){
			const created = await createDailyNote(momentDate);
			if(created) dn = created
		}

		if(Platform.isMobile){
			const leaf = plugin.app.workspace.getLeaf(true);
			void leaf.openFile(dn);
		} else {
			const leaf = plugin.app.workspace.openPopoutLeaf();
			void leaf.openFile(dn);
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
					value={selectedLog.summary}
					onChange={handleChange}
				/>
				{
					appHasDailyNotesPluginLoaded() && (
						<button type="button" onClick={() => {
							void handleOpenDailyNote();
						}}>
							<span style={{
								whiteSpace: "nowrap",
								textOverflow: "ellipsis",
								overflow: "hidden",
								maxWidth: "10rem"
							}}>Open {selectedDate} note</span>
						</button>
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
