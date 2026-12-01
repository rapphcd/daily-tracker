import {ChangeEvent, useEffect, useRef, useState} from "react";
import {useTracking} from "../TrackingContext";
import SleepFields from "./SleepFields";
import SummaryFields from "./SummaryFields";
import MoodField from "./MoodField";
import HabitsFields from "./HabitsFields";
import WorkField from "./WorkField";
import {setIcon} from "obsidian";
import EnergyField from "./EnergyField";
import CustomTrackersFields from "./CustomTrackersFields";
import RecapsModal from "../RecapsModal";

function DailyRecap() {
	const {saveTodayLog, selectedLog, plugin, app} = useTracking();
	const [sleepStart, setSleepStart] = useState(selectedLog?.sleep ? selectedLog?.sleep.start || "" : "");
	const [sleepEnd, setSleepEnd] = useState(selectedLog?.sleep ? selectedLog?.sleep.end || "" : "");
	const reloadIconRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (reloadIconRef.current) {
			setIcon(reloadIconRef.current, "refresh-cw");
		}
	}, []);

	const handleWorkTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
		if (selectedLog == undefined) return;
		let valeur = e.target.value;
		let num = 0;

		if (valeur != "") {
			e.target.value = "0";
			num = parseFloat(valeur);
		}

		if (num <= 0) {
			e.target.value = "0";
			num = 0
		} else if (num > 24) {
			e.target.value = "24"
			num = 24
		}

		saveTodayLog({
			...selectedLog,
			workTime: num
		});
	}

	useEffect(() => {
		const getMinutesTime = (time: string) => {
			const mins = time.split(":")[1] || "0";
			const hours = time.split(":")[0] || "0";

			return parseInt(hours) * 60 + parseInt(mins);
		}
		const updateSleepTime = () => {
			if (selectedLog == undefined || sleepStart == "" || sleepEnd == "") {
				if(selectedLog != undefined){
					saveTodayLog({
						...selectedLog,
						sleep: {
							start: sleepStart ?? "",
							end: sleepEnd ?? "",
							time: 0
						}
					});
				}
				return
			}
			const sleepStartMin = getMinutesTime(sleepStart);
			const sleepEndMin = getMinutesTime(sleepEnd);

			let timeGap = sleepEndMin - sleepStartMin;

			if (timeGap < 0) timeGap += 24 * 60;

			saveTodayLog({
				...selectedLog,
				sleep: {
					start: sleepStart,
					end: sleepEnd,
					time: timeGap
				}
			});
		}
		updateSleepTime()
	}, [sleepStart, sleepEnd]);

	useEffect(() => {
		if (selectedLog?.sleep) {
			setSleepEnd(selectedLog.sleep.end);
			setSleepStart(selectedLog.sleep.start)
		}
	}, [selectedLog]);

	return (
		<div>
			{selectedLog != undefined && (
				<div key={selectedLog.date} className={"daily-tracker-recap"}>
					<div style={{
						display: "flex",
						justifyContent: "space-between"
					}}>
						<h1 style={{
							marginBottom: "0",
							marginTop: "0",
							fontSize: "23px"
						}}>Daily tracker - {new Date(selectedLog.date).toLocaleDateString()}</h1>
						<button ref={reloadIconRef} onClick={() => {
							window.location.reload();
						}}></button>
					</div>
					<SummaryFields/>
					{selectedLog.mood != undefined && (<MoodField/>)}
					{selectedLog.energy != undefined && (<EnergyField/>)}
					<div className={"daily-tracker-bento-row"}>
						{Object.keys(selectedLog.habits).filter((h) => !plugin.settings.archivedHabits.includes(h) && selectedLog.habits[h] != undefined).length > 0 && (
							<HabitsFields/>
						)}
						{selectedLog.sleep != undefined && (
							<SleepFields
								start={sleepStart}
								end={sleepEnd}
								duration={selectedLog.sleep.time}
								onStartChange={setSleepStart}
								onEndChange={setSleepEnd}
							/>
						)}
					</div>
					<div className="daily-tracker-durations">
						<WorkField handleWorkTimeChange={handleWorkTimeChange}/>
					</div>
					{
						selectedLog.customTrackers && selectedLog.customTrackers.length > 0 && <CustomTrackersFields/>
					}
					<div style={{
						display: "flex",
						width: "100%",
						gap: "0.5rem"
					}}>
						<button className="daily-tracker-open-stats" onClick={() => {
							plugin.activateStatsView().catch(() => {})
						}}>Open statistics</button>
						<button className="daily-tracker-open-stats" onClick={() => {
							new RecapsModal(app, plugin).open()
						}}>Open wrapped</button>
					</div>
				</div>
			)}
		</div>
	);
}

export default DailyRecap;
