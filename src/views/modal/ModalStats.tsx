import {useTracking} from "../TrackingContext";
import {
	Pie, PieChart
} from "recharts";
import {useEffect, useState} from "react";
import {Platform} from "obsidian";
import SleepWorkChart from "../statistics/SleepWorkChart";
import MoodStats from "../statistics/MoodStats";
import HabitsGraph from "../statistics/HabitsGraph";


const legend = ["Sleep time", "Work time", "Other"]
const colors = ["#8884d8", "#82ca9d", "#FFBB28"]

function ModalStats() {
	const {selectedLog, logs} = useTracking();
	const [avgSleep, setAvgSleep] = useState(0);
	const [avgWork, setAvgWork] = useState(0);


	function formatDuration(hoursFloat: number) {
		const h = Math.floor(hoursFloat);
		const m = Math.round((hoursFloat - h) * 60);
		return `${h}h${m != 0 ? ` ${m}m` : ""}`;
	}

	useEffect(() => {
		const retrieveStats = () => {
			const sleep: { nb: number, hr: number } = {nb: 0, hr: 0};
			const work: { nb: number, hr: number } = {nb: 0, hr: 0};

			for (const key of Object.keys(logs).slice(-30)) {
				const log = logs[key];
				if (log == undefined || log.sleep == undefined) continue;

				sleep.nb += 1;
				sleep.hr += log.sleep.time / 60;

				work.nb += 1;
				work.hr += log.workTime;
			}
			setAvgSleep(Math.round(1000 * (sleep.hr / sleep.nb)) / 1000)
			setAvgWork(Math.round(1000 * (work.hr / work.nb)) / 1000);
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
						}}>Statistics</h2>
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
									<div style={{
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										gap: "5px"
									}}>
										{
											Object.keys(logs).filter((a) => logs[a] != undefined && logs[a].sleep != undefined).sort((a, b) => new Date(a) > new Date(b) ? 1 : -1).slice(-4).map((k) => {
												const log = logs[k];
												if (log == undefined || log.sleep == undefined) return;
												const [m, j] = log.date.split("-").slice(1);
												return (
													<div key={log.date} style={{
														display: "flex",
														flexDirection: "column",
														alignItems: "center",
														justifyContent: "center`",
														width: "100%"
													}}>
														<h4 style={{
															margin: "0",
															paddingBottom: "10px",
															fontSize: "9px",
														}}>{j}/{m}</h4>
														<PieChart
															style={{width: '100%', height: 'fit-content', aspectRatio: 1}}
															responsive>
															<Pie
																data={[
																	{
																		name: "Sleep time",
																		value: log.sleep.time / 60,
																		fill: "#8884d8"
																	},
																	{
																		name: "Work time",
																		value: log.workTime,
																		fill: "#82ca9d"
																	},
																	{
																		name: "Other",
																		value: 24 - log.workTime - (log.sleep.time / 60),
																		fill: "#FFBB28"
																	}
																]}
																cx="50%"
																cy="50%"
																innerRadius="75%"
																outerRadius="100%"
																cornerRadius="50%"
																fill="#8884d8"
																paddingAngle={5}
																dataKey="value"
																isAnimationActive={true}
															/>
														</PieChart>
													</div>
												)
											})
										}
									</div>
									<div style={{display: 'flex', gap: '20px', marginTop: '20px'}}>
										{legend.map((label, index) => (
											<div key={index} style={{
												display: 'flex',
												alignItems: 'center',
												gap: '8px',
												fontSize: "10px",
												textWrap: "nowrap"
											}}>
												<div style={{
													width: '12px',
													height: '12px',
													backgroundColor: colors[index]
												}}/>
												<span>{label}</span>
											</div>
										))}
									</div>

								</div>
							</div>
						</div>
					</div>
				)
			}
		</div>
	)
}

export default ModalStats;
