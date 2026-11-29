import {useTracking} from "../TrackingContext";
import {useEffect, useState} from "react";
import {Platform} from "obsidian";
import SleepWorkChart from "../statistics/SleepWorkChart";
import MoodStats from "../statistics/MoodStats";
import HabitsGraph from "../statistics/HabitsGraph";
import DaysPieChart from "../statistics/DaysPieChart";
import MoodEvolution from "../statistics/MoodEvolution";



function ModalStats() {
	const {selectedLog, logs} = useTracking();
	const [avgSleep, setAvgSleep] = useState(0);
	const [avgWork, setAvgWork] = useState(0);

	function formatDuration(hoursFloat: number) {
		const totalMinutes = Math.round(hoursFloat * 60);
		const h = Math.floor(totalMinutes / 60);
		const m = totalMinutes % 60;

		return m === 0 ? `${h}h` : `${h}h ${m}m`;
	}

	useEffect(() => {
		const retrieveStats = () => {
			const sleep: { nb: number, hr: number } = {nb: 0, hr: 0};
			const work: { nb: number, hr: number } = {nb: 0, hr: 0};

			for (const key of Object.keys(logs).sort((a, b) => new Date(a) > new Date(b) ? 1 : -1).slice(-30)) {
				const log = logs[key];
				if (log == undefined) continue;

				if(log.sleep != undefined){
					sleep.nb += 1;
					sleep.hr += log.sleep.time / 60;
				}

				work.nb += 1;
				work.hr += log.workTime;
			}

			setAvgSleep(Math.round(1000 * (sleep.hr / (sleep.nb > 0 ? sleep.nb : 1))) / 1000)
			setAvgWork(Math.round(1000 * (work.hr / (work.nb > 0 ? work.nb : 1))) / 1000);
		}

		retrieveStats()
	}, [logs])

	return (
		<div>
			{
				selectedLog != undefined && (
					<div style={{
						height: "100%",
						width: '100%',
						display: "flex",
						flexDirection: "column",
						gap: "10px"
					}}>
						<h2 style={{
							textAlign: "center",
							padding: "0 1rem 0.5rem 1rem",
							margin: "0"
						}}>Statistics (30d)</h2>
						<div className={"statCont"} style={{
							display: "flex",
							flexDirection: Platform.isMobile ? "column" : "row",
							flexWrap: "nowrap",
							gap: "10px"
						}}>
							<div  style={{
								width: '100%',
								flex: "1",
								display: "flex",
								flexDirection: "column",
								justifyContent: "space-between",
								gap: "10px"
							}}>
								<div style={{
									backgroundColor: "var(--background-secondary)",
									borderRadius: "var(--radius-l)",
									padding: "1rem",
									width: '100%',
									flex: "1",
									display: "flex",
									flexDirection: "column",
									justifyContent: "space-between"
								}}>
									<div style={{height: "fit-content"}}>
										<h3 style={{
											textAlign: "center",
											padding: "0 1rem 0 1rem",
											margin: "0",
											marginBottom: "10px"
										}}>Averages</h3>
										<div style={{
											display: "flex",
											justifyContent: "space-around",
											alignItems: "start",
											gap: "10px"
										}}>
											<div>
												<p style={{fontSize: "20px", margin: "0"}}>{formatDuration(avgSleep)}</p>
												<p style={{fontSize: "8px", marginTop: "0"}}>Avg. Sleep</p>
											</div>
											<div>
												<p style={{fontSize: "20px", margin: "0"}}>{formatDuration(avgWork)}</p>
												<p style={{fontSize: "8px", marginTop: "0"}}>Avg. Work</p>
											</div>
										</div>
									</div>
									<div style={{
										height: "fit-content",
										display: "flex",
										justifyContent: "center",
										alignItems: "center"
									}}>
										<SleepWorkChart/>
									</div>
								</div>
								<div style={{
									backgroundColor: "var(--background-secondary)",
									borderRadius: "var(--radius-l)",
									padding: "1rem",
									width: '100%',
									flex: "1",
									display: "flex",
									flexDirection: "column",
									justifyContent: "space-between"
								}}>
									<MoodStats/>
								</div>
							</div>
							<div style={{
								display: "flex",
								flexDirection: "column",
								gap: "10px"
							}}>
								<div style={{
									backgroundColor: "var(--background-secondary)",
									borderRadius: "var(--radius-l)",
									padding: "0.5rem",
									width: '100%',
									flex: "1",
								}}>
									<HabitsGraph/>
								</div>
								<div style={{
									backgroundColor: "var(--background-secondary)",
									borderRadius: "var(--radius-l)",
									padding: "1rem",
									width: "100%"
								}}>
									<h3 style={{
										textAlign: "center",
										padding: "0 1rem 0 1rem",
										margin: "0",
										marginBottom: "10px"
									}}>Last days</h3>
									<DaysPieChart/>
								</div>
							</div>
						</div>
						<div style={{
							backgroundColor: "var(--background-secondary)",
							borderRadius: "var(--radius-l)",
							padding: "0.5rem",
							width: '100%',
							flex: "1",
						}}>
							<h3 style={{
								textAlign: "center",
								padding: "0 1rem 0 1rem",
								margin: "0",
								marginBottom: "10px"
							}}>Mood evolution</h3>
							<MoodEvolution/>
						</div>
					</div>
				)
			}
		</div>
	)
}

export default ModalStats;
